import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { setupAuth, hashPassword } from "./auth";
import { api } from "@shared/routes";
import { z } from "zod";
import passport from "passport";

// Multinomial Naive Bayes classifier. The compact starter corpus is intentionally
// embedded so the app works immediately; replace it with a larger labelled dataset
// for meaningful production performance.
type LabelledMessage = { text: string; spam: boolean };
const TRAINING_MESSAGES: LabelledMessage[] = [
  { text: "Congratulations you won a free cash prize claim now", spam: true },
  { text: "Urgent winner click here to claim your lottery reward", spam: true },
  { text: "Limited time offer buy now and get a guaranteed discount", spam: true },
  { text: "You have been selected for a free gift card", spam: true },
  { text: "Make money fast work from home earn cash today", spam: true },
  { text: "Verify your account immediately to avoid suspension click link", spam: true },
  { text: "Exclusive deal claim your bonus prize now", spam: true },
  { text: "Lowest price guaranteed subscribe for special offers", spam: true },
  { text: "Your loan is approved apply now for instant cash", spam: true },
  { text: "You are our lucky winner claim free tickets", spam: true },
  { text: "Please find the meeting agenda attached for tomorrow", spam: false },
  { text: "Can we schedule a call to discuss the project update", spam: false },
  { text: "Thank you for sending the report I will review it", spam: false },
  { text: "The team meeting starts at ten in the conference room", spam: false },
  { text: "Your order has shipped and will arrive on Friday", spam: false },
  { text: "Please review the attached invoice before payment", spam: false },
  { text: "I have shared the notes from our discussion", spam: false },
  { text: "Could you send me the presentation when you have time", spam: false },
  { text: "The assignment deadline has been extended to Monday", spam: false },
  { text: "Your password was successfully changed", spam: false },
];

const tokenize = (input: string): string[] =>
  input.toLowerCase().match(/[a-z0-9]+(?:'[a-z]+)?/g) ?? [];

function trainNaiveBayes(messages: LabelledMessage[]) {
  const counts = { spam: new Map<string, number>(), ham: new Map<string, number>() };
  const totals = { spam: 0, ham: 0 };
  const documents = { spam: 0, ham: 0 };
  const vocabulary = new Set<string>();

  for (const message of messages) {
    const label = message.spam ? "spam" : "ham";
    documents[label] += 1;
    for (const token of tokenize(message.text)) {
      vocabulary.add(token);
      counts[label].set(token, (counts[label].get(token) ?? 0) + 1);
      totals[label] += 1;
    }
  }
  return { counts, totals, documents, vocabulary };
}

const bayesModel = trainNaiveBayes(TRAINING_MESSAGES);

function detectSpam(input: string): { isSpam: boolean; probability: number } {
  const tokens = tokenize(input);
  if (tokens.length === 0) return { isSpam: false, probability: 0.5 };

  const model = bayesModel;
  const vocabularySize = Math.max(model.vocabulary.size, 1);
  const totalDocuments = model.documents.spam + model.documents.ham;
  let spamLog = Math.log(model.documents.spam / totalDocuments);
  let hamLog = Math.log(model.documents.ham / totalDocuments);

  // Laplace smoothing prevents unseen words from producing zero probability.
  for (const token of tokens) {
    spamLog += Math.log(((model.counts.spam.get(token) ?? 0) + 1) / (model.totals.spam + vocabularySize));
    hamLog += Math.log(((model.counts.ham.get(token) ?? 0) + 1) / (model.totals.ham + vocabularySize));
  }

  const maxLog = Math.max(spamLog, hamLog);
  const spamLikelihood = Math.exp(spamLog - maxLog);
  const hamLikelihood = Math.exp(hamLog - maxLog);
  const probability = spamLikelihood / (spamLikelihood + hamLikelihood);
  return { isSpam: probability >= 0.5, probability };
}

function publicUser(user: any) {
  const { passwordHash: _passwordHash, ...safeUser } = user;
  return safeUser;
}

function loginSession(req: any, user: any): Promise<void> {
  return new Promise((resolve, reject) => {
    req.logIn(user, (error: unknown) => error ? reject(error) : resolve());
  });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  app.post(api.auth.register.path, async (req, res) => {
    try {
      const input = api.auth.register.input.parse(req.body);
      const name = input.name.trim();
      const email = input.email.trim().toLowerCase();

      if (!name) return res.status(400).json({ message: "Please enter your name." });
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: "An account with this email already exists. Please sign in." });
      }

      const passwordHash = await hashPassword(input.password);
      const user = await storage.createUser({ name, email, passwordHash });
      await loginSession(req, user);
      return res.status(201).json(publicUser(user));
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0]?.message || "Please check your details." });
      }
      // PostgreSQL unique constraint can also be hit by simultaneous registrations.
      if (error?.code === "23505") {
        return res.status(409).json({ message: "An account with this email already exists. Please sign in." });
      }
      console.error("Registration error:", error);
      return res.status(500).json({ message: "We couldn't create your account. Check the server/database configuration and try again." });
    }
  });

  app.post(api.auth.login.path, (req, res, next) => {
    const parsed = api.auth.login.input.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Enter a valid email address and a password of at least 6 characters." });
    }
    req.body.email = parsed.data.email.trim().toLowerCase();

    passport.authenticate("local", async (error: any, user: any, info: any) => {
      if (error) return next(error);
      if (!user) return res.status(401).json({ message: info?.message || "Incorrect email or password." });
      try {
        await loginSession(req, user);
        return res.status(200).json(publicUser(user));
      } catch (loginError) {
        return next(loginError);
      }
    })(req, res, next);
  });

  app.post(api.auth.logout.path, (req, res, next) => {
    req.logout((error) => {
      if (error) return next(error);
      req.session.destroy((destroyError: any) => {
        if (destroyError) return next(destroyError);
        res.clearCookie("spamdetector.sid", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
        return res.json({ message: "Logged out successfully." });
      });
    });
  });

  app.get(api.auth.me.path, (req, res) => {
    if (!req.isAuthenticated() || !req.user) {
      return res.status(401).json({ message: "Please sign in to continue." });
    }
    return res.json(publicUser(req.user));
  });

  app.post(api.predictions.detect.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Please sign in to continue." });
    try {
      const { text } = api.predictions.detect.input.parse(req.body);
      const result = detectSpam(text);
      const prediction = await storage.createPrediction({
        userId: req.user!.id,
        text,
        isSpam: result.isSpam,
        probability: result.probability.toString(),
      });
      return res.json(prediction);
    } catch (error) {
      if (error instanceof z.ZodError) return res.status(400).json({ message: "Please enter an email message to analyze." });
      console.error("Prediction error:", error);
      return res.status(500).json({ message: "Unable to analyze this message right now." });
    }
  });

  app.get(api.predictions.history.path, async (req, res, next) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Please sign in to continue." });
    try {
      return res.json(await storage.getUserPredictions(req.user!.id));
    } catch (error) { return next(error); }
  });

  app.get(api.predictions.analytics.path, async (req, res, next) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Please sign in to continue." });
    try {
      return res.json(await storage.getAnalytics(req.user!.id));
    } catch (error) { return next(error); }
  });

  return httpServer;
}

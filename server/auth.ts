import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import type { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { storage } from "./storage";
import type { User as SelectUser } from "@shared/schema";

// Passport's request.user is the database user record.
declare global {
  namespace Express {
    interface User extends SelectUser {}
  }
}

const scryptAsync = promisify(scrypt);

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${derivedKey.toString("hex")}.${salt}`;
}

async function comparePasswords(plainText: string, storedHash: string): Promise<boolean> {
  try {
    const separator = storedHash.indexOf(".");
    if (separator <= 0) return false;
    const hash = storedHash.slice(0, separator);
    const salt = storedHash.slice(separator + 1);
    if (!salt || !/^[0-9a-f]+$/i.test(hash) || hash.length !== 128) return false;
    const expected = Buffer.from(hash, "hex");
    const actual = (await scryptAsync(plainText, salt, 64)) as Buffer;
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function setupAuth(app: Express) {
  const isProduction = process.env.NODE_ENV === "production";
  const sessionSecret = process.env.SESSION_SECRET;
  if (isProduction && !sessionSecret) {
    throw new Error("SESSION_SECRET must be set in production.");
  }

  const sessionSettings: session.SessionOptions = {
    name: "spamdetector.sid",
    secret: sessionSecret || "local-development-session-secret-change-me",
    resave: false,
    saveUninitialized: false,
    store: storage.sessionStore,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: isProduction,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  };

  if (isProduction) app.set("trust proxy", 1);

  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(new LocalStrategy(
    { usernameField: "email", passwordField: "password" },
    async (email, password, done) => {
      try {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await storage.getUserByEmail(normalizedEmail);
        if (!user || !(await comparePasswords(password, user.passwordHash))) {
          return done(null, false, { message: "Incorrect email or password." });
        }
        return done(null, user);
      } catch (error) {
        return done(error as Error);
      }
    },
  ));

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUser(id);
      if (!user) return done(null, false);
      return done(null, user);
    } catch (error) {
      return done(error as Error);
    }
  });
}

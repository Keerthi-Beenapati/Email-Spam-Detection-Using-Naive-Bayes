import { db } from "./db";
import { users, predictions, type InsertUser, type User, type InsertPrediction, type Prediction } from "@shared/schema";
import { eq, desc, sql } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresStore = connectPg(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createPrediction(prediction: InsertPrediction): Promise<Prediction>;
  getUserPredictions(userId: number): Promise<Prediction[]>;
  getAnalytics(userId: number): Promise<{ totalChecked: number; spamCount: number; hamCount: number; accuracy: number | null }>;
  
  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const normalizedEmail = email.trim().toLowerCase();
    const [user] = await db.select().from(users).where(sql`lower(${users.email}) = ${normalizedEmail}`);
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createPrediction(prediction: InsertPrediction): Promise<Prediction> {
    const [pred] = await db.insert(predictions).values(prediction).returning();
    return pred;
  }

  async getUserPredictions(userId: number): Promise<Prediction[]> {
    return await db.select().from(predictions).where(eq(predictions.userId, userId)).orderBy(desc(predictions.createdAt));
  }

  async getAnalytics(userId: number): Promise<{ totalChecked: number; spamCount: number; hamCount: number; accuracy: number | null }> {
    const userPredictions = await db.select().from(predictions).where(eq(predictions.userId, userId));
    const totalChecked = userPredictions.length;
    const spamCount = userPredictions.filter((prediction) => prediction.isSpam).length;
    const hamCount = totalChecked - spamCount;

    // Accuracy cannot be calculated from predictions alone; it requires ground-truth labels.
    return { totalChecked, spamCount, hamCount, accuracy: null };
  }
}

export const storage = new DatabaseStorage();

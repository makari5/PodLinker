import { type Message, type InsertMessage, type UserPreferences, type InsertUserPreferences } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Messages
  getMessages(): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  deleteAllMessages(): Promise<void>;
  
  // User Preferences
  getUserPreferences(): Promise<UserPreferences | undefined>;
  updateUserPreferences(prefs: Partial<InsertUserPreferences>): Promise<UserPreferences>;
}

export class MemStorage implements IStorage {
  private messages: Map<string, Message>;
  private userPreferences: UserPreferences | null;

  constructor() {
    this.messages = new Map();
    this.userPreferences = null;
  }

  async getMessages(): Promise<Message[]> {
    return Array.from(this.messages.values()).sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      imageUrl: insertMessage.imageUrl || null,
      timestamp: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async deleteAllMessages(): Promise<void> {
    this.messages.clear();
  }

  async getUserPreferences(): Promise<UserPreferences | undefined> {
    return this.userPreferences || undefined;
  }

  async updateUserPreferences(prefs: Partial<InsertUserPreferences>): Promise<UserPreferences> {
    if (!this.userPreferences) {
      this.userPreferences = {
        id: randomUUID(),
        hasSeenWelcome: prefs.hasSeenWelcome ?? false,
        theme: prefs.theme ?? "dark",
      };
    } else {
      this.userPreferences = {
        ...this.userPreferences,
        ...prefs,
      };
    }
    return this.userPreferences;
  }
}

export const storage = new MemStorage();

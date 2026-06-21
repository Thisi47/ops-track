import { pgTable, serial, text, timestamp, pgEnum } from "drizzle-orm/pg-core";

export const statusEnum = pgEnum("status", [
  "SIGNALÉ",
  "EN_COURS",
  "RÉSOLU",
  "CLOS",
]);

export const severityEnum = pgEnum("severity", [
  "MINEURE",
  "SIGNACATIVE",
  "CRITIQUE",
]);

export const incidents = pgTable("incidents", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  status: statusEnum("status").default("SIGNALÉ").notNull(),
  severity: severityEnum("severity").default("MINEURE").notNull(),
  latitude: text("latitude"),
  longitude: text("longitude"),
  author_id: text("author_id").default("system").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

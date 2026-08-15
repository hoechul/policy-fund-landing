import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

export const consultRequests = pgTable("consult_requests", {
  id: serial("id").primaryKey(),
  phone: text("phone").notNull(),
  timeSlot: text("time_slot").notNull(),
  bizNo: text("biz_no").notNull(),
  ceoName: text("ceo_name").notNull(),
  fitScore: integer("fit_score").notNull(),
  fitLabel: text("fit_label").notNull(),
  limitLabel: text("limit_label").notNull(),
  difficultyLabel: text("difficulty_label").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

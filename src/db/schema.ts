import { index, integer, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  googleSub: text("google_sub").notNull(),
  email: text("email").notNull(),
  name: text("name"),
  picture: text("picture"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
}, (t) => ({
  googleSubIdx: uniqueIndex("users_google_sub_unique").on(t.googleSub),
  emailIdx: uniqueIndex("users_email_unique").on(t.email),
}));

export const userSessions = sqliteTable("user_sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  secretHash: text("secret_hash").notNull(),
  expiresAt: integer("expires_at").notNull(),
  createdAt: text("created_at").notNull(),
}, (t) => ({
  userIdIdx: index("user_sessions_user_id_idx").on(t.userId),
}));

export const profiles = sqliteTable("profiles", {
  id: text("id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  fullName: text("full_name"),
  email: text("email"),
  avatarUrl: text("avatar_url"),
  size: text("size").default("M"),
  budget: integer("budget").default(5000),
  sizes: text("sizes").notNull().default("[]"),
  maxBudget: integer("max_budget"),
  preferredSizes: text("preferred_sizes").notNull().default("[]"),
  preferredCategories: text("preferred_categories").notNull().default("[]"),
  preferences: text("preferences").notNull().default("{}"),
  tokensUsed: integer("tokens_used").notNull().default(0),
  lastResetAt: text("last_reset_at"),
  themePreference: text("theme_preference"),
  modePreference: text("mode_preference"),
  customPrimaryHsl: text("custom_primary_hsl"),
  customSeedColor: text("custom_seed_color"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const quickbuyProfiles = sqliteTable("quickbuy_profiles", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull().default("You"),
  avatarLabel: text("avatar_label").notNull().default("Y"),
  sizes: text("sizes").notNull().default("[]"),
  preferredCategories: text("preferred_categories").notNull().default("[]"),
  maxBudget: integer("max_budget"),
  isDefault: integer("is_default", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
}, (t) => ({
  userIdIdx: index("quickbuy_profiles_user_id_idx").on(t.userId),
}));

export const chatSessions = sqliteTable("chat_sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  status: text("status").notNull().default("active"),
  requirements: text("requirements").notNull().default("{}"),
  title: text("title"),
  mode: text("mode").notNull().default("explore"),
  pinned: integer("pinned", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
}, (t) => ({
  userIdIdx: index("chat_sessions_user_id_idx").on(t.userId),
}));

export const chatMessages = sqliteTable("chat_messages", {
  id: text("id").primaryKey(),
  sessionId: text("session_id").notNull().references(() => chatSessions.id, { onDelete: "cascade" }),
  sender: text("sender").notNull(),
  message: text("message").notNull(),
  createdAt: text("created_at").notNull(),
}, (t) => ({
  sessionIdIdx: index("chat_messages_session_id_idx").on(t.sessionId),
}));

export const orders = sqliteTable("orders", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  product: text("product").notNull(),
  paymentMethod: text("payment_method").notNull(),
  status: text("status").notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
}, (t) => ({
  userIdIdx: index("orders_user_id_idx").on(t.userId),
}));

export const userSavedProducts = sqliteTable("user_saved_products", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  productId: text("product_id").notNull(),
  productName: text("product_name").notNull(),
  price: real("price").notNull(),
  imageUrl: text("image_url").notNull(),
  isCart: integer("is_cart", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
}, (t) => ({
  uniqueUserProduct: uniqueIndex("user_saved_products_user_id_product_id_unique").on(t.userId, t.productId),
  userIdIdx: index("user_saved_products_user_id_idx").on(t.userId),
}));

export const dailyMessageLimits = sqliteTable("daily_message_limits", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  usageDate: text("usage_date").notNull(),
  messageCount: integer("message_count").notNull().default(0),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
}, (t) => ({
  uniqueUserDate: uniqueIndex("daily_message_limits_user_id_usage_date_unique").on(t.userId, t.usageDate),
  userIdIdx: index("daily_message_limits_user_id_idx").on(t.userId),
}));

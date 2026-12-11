import {
  serial,
  text,
  timestamp,
  integer,
  pgTable,
  doublePrecision
} from "drizzle-orm/pg-core";

// Coin has CoinGecko Id, coin name, coin symbol is like btc ltc, glyph small symbol, badgecolor which is color, algorithm, price, 24H, 7D, Volume, Market Cap, Updated At
export const coins = pgTable("coins", {
  coingeckoId: text("coingecko_id").primaryKey(),
  name: text("name").notNull(),
  symbol: text("symbol").notNull().unique(),
  image: text("image"),
  algorithm: text("algorithm"),
  price: doublePrecision("price").notNull(),
  change24h: doublePrecision("change_24h"),
  change7d: doublePrecision("change_7d"),
  volume24h: doublePrecision("volume_24h").notNull(),
  marketCap: doublePrecision("market_cap").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Miner has a external WhatToMineId,model name, coin ticker, manufacturer,release,
// hashrate,power,algo, power in watts, gross daily revenue in usd, status
export const miners = pgTable("miners", {
  whatToMineId: integer("what_to_mine_id").primaryKey(),
  ticker: text("ticker").notNull().references(() => coins.symbol),
  model: text("model").notNull(),
  algorithm: text("algorithm"),
  manufacturer: text("manufacturer"),
  release: text("release"),
  hashRate: doublePrecision("hash_rate").notNull(),
  hashRateUnits: text("hash_rate_units").notNull(),
  watts: integer("watts").notNull(),
  coinsPerDay: doublePrecision("coins_per_day").notNull(),
  statusRanking: text("status_ranking", {
    enum: ["New", "Flagship", "Legacy"],
  }).array().default([]).notNull(),
  type: text("type", {
    enum: ["Asic", "Gpu", "Cpu"],
  }).notNull()
});

// Vendors have name, description, country, region,  payment methods, trust tier (Trusted / Watch).
export const vendors = pgTable("vendors", {
  id: serial('id').primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  country: text("country").notNull(),
  region: text("region").notNull(),
  paymentMethods: text("payment_methods", {
    enum: ["Crypto", "Wire", "Card", "ACH", "Escrow"]
  }).array().notNull(),
  trustTier: text("trust_tier", {
    enum: ["Trusted", "Watch"]
  }).notNull()
})

// Learning Resources have title, resource tpye, description, difficulty, (Basics, Intermediate, Advanced, Research), URL
export const learnResources = pgTable("learn_resources", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  resourceType: text("resource_type").notNull(),
  description: text("description").notNull(),
  difficulty: text("difficulty", {
    enum: ["Basics", "Intermediate", "Advanced", "Research"],
  }).notNull(),
  url: text("url").notNull(),
});

// Youtubers have name, description, subscriber count, channel URL

export const youtubers = pgTable("youtubers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  subCount: integer("sub_count").notNull(),
  channelUrl: text("channel_url").notNull(),
});

// Events have title, year, start/end dates, location, description

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  year: integer("year").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  eventUrl: text("event_url").notNull(),
});

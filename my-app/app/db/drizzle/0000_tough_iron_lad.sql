CREATE TABLE "coins" (
	"coingecko_id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"symbol" text NOT NULL,
	"glyph" text DEFAULT '*' NOT NULL,
	"badge_color" text DEFAULT 'bg-zinc-700 text-white' NOT NULL,
	"algorithm" text NOT NULL,
	"price" double precision NOT NULL,
	"change_24h" double precision NOT NULL,
	"change_7d" double precision NOT NULL,
	"volume_24h" double precision NOT NULL,
	"market_cap" double precision NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "coins_symbol_unique" UNIQUE("symbol")
);
--> statement-breakpoint
CREATE TABLE "events" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"year" integer NOT NULL,
	"start_date" text NOT NULL,
	"end_date" text NOT NULL,
	"location" text NOT NULL,
	"description" text NOT NULL,
	"event_url" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "learn_resources" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"resource_type" text NOT NULL,
	"description" text NOT NULL,
	"difficulty" text NOT NULL,
	"url" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "miners" (
	"what_to_mine_id" integer PRIMARY KEY NOT NULL,
	"ticker" text NOT NULL,
	"model" text NOT NULL,
	"algorithm" text NOT NULL,
	"manufacturer" text NOT NULL,
	"release" text NOT NULL,
	"hash_rate" double precision NOT NULL,
	"hash_rate_units" text NOT NULL,
	"watts" integer NOT NULL,
	"gross_daily_revenue" double precision NOT NULL,
	"status_ranking" text[] DEFAULT '{}' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vendors" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"country" text NOT NULL,
	"region" text NOT NULL,
	"payment_methods" text[] NOT NULL,
	"trust_tier" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "youtubers" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"sub_count" integer NOT NULL,
	"channel_url" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "miners" ADD CONSTRAINT "miners_ticker_coins_symbol_fk" FOREIGN KEY ("ticker") REFERENCES "public"."coins"("symbol") ON DELETE no action ON UPDATE no action;
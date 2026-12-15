ALTER TABLE "miners" DROP CONSTRAINT "miners_ticker_coins_symbol_fk";
--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "what_to_mine_id" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "algorithm" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "coins_per_day" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "status_ranking" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "miners" DROP COLUMN "ticker";
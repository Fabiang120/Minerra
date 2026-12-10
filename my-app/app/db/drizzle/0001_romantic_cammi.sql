ALTER TABLE "miners" ADD COLUMN "coins_per_day" double precision NOT NULL;--> statement-breakpoint
ALTER TABLE "miners" DROP COLUMN "gross_daily_revenue";
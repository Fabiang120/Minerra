ALTER TABLE "coins" DROP CONSTRAINT IF EXISTS "coins_symbol_unique";--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "watts" SET DATA TYPE double precision;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "coins_per_day" DROP DEFAULT;
ALTER TABLE "miners" ALTER COLUMN "coins_per_day" SET DATA TYPE jsonb USING '{}'::jsonb;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "coins_per_day" SET DEFAULT '{}'::jsonb;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "coins_per_day" SET NOT NULL;c
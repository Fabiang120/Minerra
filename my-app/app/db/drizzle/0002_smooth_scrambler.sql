ALTER TABLE "coins" ALTER COLUMN "algorithm" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "coins" ALTER COLUMN "change_24h" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "coins" ALTER COLUMN "change_7d" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "algorithm" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "manufacturer" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "miners" ALTER COLUMN "release" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "coins" ADD COLUMN "image" text;--> statement-breakpoint
ALTER TABLE "coins" DROP COLUMN "glyph";--> statement-breakpoint
ALTER TABLE "coins" DROP COLUMN "badge_color";
CREATE TABLE "booking_date_samples" (
	"id" serial PRIMARY KEY NOT NULL,
	"date" date NOT NULL,
	"is_demo" boolean DEFAULT true NOT NULL,
	"note" text NOT NULL,
	CONSTRAINT "booking_date_samples_date_unique" UNIQUE("date")
);
--> statement-breakpoint
CREATE TABLE "parent_profiles" (
	"id" serial PRIMARY KEY NOT NULL,
	"display_name" text NOT NULL,
	"email" varchar(255) NOT NULL,
	"is_demo" boolean DEFAULT true NOT NULL,
	CONSTRAINT "parent_profiles_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "psychologist_profiles" (
	"id" serial PRIMARY KEY NOT NULL,
	"display_name" text NOT NULL,
	"specialty" text NOT NULL,
	"photo_placeholder" text NOT NULL,
	"languages" text[] NOT NULL,
	"is_placeholder" boolean DEFAULT true NOT NULL
);

CREATE TABLE "consult_requests" (
	"id" serial PRIMARY KEY NOT NULL,
	"phone" text NOT NULL,
	"time_slot" text NOT NULL,
	"biz_no" text NOT NULL,
	"ceo_name" text NOT NULL,
	"fit_score" integer NOT NULL,
	"fit_label" text NOT NULL,
	"limit_label" text NOT NULL,
	"difficulty_label" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

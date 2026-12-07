CREATE TABLE `departments` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `departments_name_unique` ON `departments` (`name`);--> statement-breakpoint
CREATE TABLE `game_banners` (
	`game_id` text PRIMARY KEY NOT NULL,
	`image_data` blob NOT NULL,
	`content_type` text DEFAULT 'image/webp' NOT NULL,
	FOREIGN KEY (`game_id`) REFERENCES `games`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `games` (
	`id` text PRIMARY KEY NOT NULL,
	`tournament_id` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`location` text,
	`is_done` integer DEFAULT false NOT NULL,
	`game_type` text DEFAULT 'Standard' NOT NULL,
	`is_organizers_participating` integer DEFAULT false NOT NULL,
	`has_banner` integer DEFAULT false NOT NULL,
	`participants` text DEFAULT '[]' NOT NULL,
	`organizers` text DEFAULT '[]' NOT NULL,
	`spectators` text DEFAULT '[]' NOT NULL,
	`first_place` text DEFAULT '[]' NOT NULL,
	`second_place` text DEFAULT '[]' NOT NULL,
	`third_place` text DEFAULT '[]' NOT NULL
);
--> statement-breakpoint
CREATE INDEX `games_tournament_id_idx` ON `games` (`tournament_id`);--> statement-breakpoint
CREATE TABLE `person_images` (
	`person_id` text PRIMARY KEY NOT NULL,
	`image_data` blob NOT NULL,
	`content_type` text DEFAULT 'image/webp' NOT NULL,
	FOREIGN KEY (`person_id`) REFERENCES `persons`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `persons` (
	`id` text PRIMARY KEY NOT NULL,
	`first_name` text NOT NULL,
	`last_name` text NOT NULL,
	`department_id` text,
	`has_profile_image` integer DEFAULT false NOT NULL,
	FOREIGN KEY (`department_id`) REFERENCES `departments`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE TABLE `simracing_results` (
	`id` text PRIMARY KEY NOT NULL,
	`game_id` text NOT NULL,
	`person_id` text NOT NULL,
	`race_time_ms` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `simracing_results_game_id_person_id_idx` ON `simracing_results` (`game_id`,`person_id`);--> statement-breakpoint
CREATE TABLE `tournaments` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`point_rules_participation` integer DEFAULT 3 NOT NULL,
	`point_rules_first_place` integer DEFAULT 3 NOT NULL,
	`point_rules_second_place` integer DEFAULT 2 NOT NULL,
	`point_rules_third_place` integer DEFAULT 1 NOT NULL,
	`point_rules_org_with_participation` integer DEFAULT 1 NOT NULL,
	`point_rules_org_without_participation` integer DEFAULT 3 NOT NULL,
	`point_rules_spectator` integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `tournaments_slug_unique` ON `tournaments` (`slug`);
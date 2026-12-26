CREATE TABLE `days` (
	`user` text NOT NULL,
	`day` text NOT NULL,
	`totals` text NOT NULL,
	PRIMARY KEY(`user`, `day`),
	FOREIGN KEY (`user`) REFERENCES `learners`(`user`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `learners` (
	`user` text PRIMARY KEY NOT NULL,
	`account` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`prefs` text NOT NULL,
	`saved` text DEFAULT '[]' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `memories` (
	`user` text NOT NULL,
	`card` text NOT NULL,
	`data` text NOT NULL,
	PRIMARY KEY(`user`, `card`),
	FOREIGN KEY (`user`) REFERENCES `learners`(`user`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `reviews` (
	`user` text NOT NULL,
	`revision` integer NOT NULL,
	`card` text NOT NULL,
	`time` integer NOT NULL,
	`log` text NOT NULL,
	PRIMARY KEY(`user`, `revision`),
	FOREIGN KEY (`user`) REFERENCES `learners`(`user`) ON UPDATE no action ON DELETE no action
);

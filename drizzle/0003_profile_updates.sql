CREATE TABLE `profile_updates` (
	`user` text NOT NULL,
	`revision` integer NOT NULL,
	`data` text NOT NULL,
	PRIMARY KEY(`user`, `revision`),
	FOREIGN KEY (`user`) REFERENCES `learners`(`user`) ON UPDATE no action ON DELETE no action
);

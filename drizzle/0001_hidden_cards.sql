CREATE TABLE `hidden` (
	`user` text NOT NULL,
	`card` text NOT NULL,
	`revision` integer NOT NULL,
	PRIMARY KEY(`user`, `card`),
	FOREIGN KEY (`user`) REFERENCES `learners`(`user`) ON UPDATE no action ON DELETE no action
);

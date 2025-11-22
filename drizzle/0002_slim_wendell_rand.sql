CREATE TABLE `translations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`source_text` text NOT NULL,
	`source_language` varchar(5) NOT NULL DEFAULT 'pt',
	`target_language` varchar(5) NOT NULL,
	`translated_text` text NOT NULL,
	`content_type` varchar(50) NOT NULL,
	`content_id` int,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `translations_id` PRIMARY KEY(`id`)
);

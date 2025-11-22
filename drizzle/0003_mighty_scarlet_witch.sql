CREATE TABLE `image_tags` (
	`imageId` int NOT NULL,
	`tagId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now())
);
--> statement-breakpoint
CREATE TABLE `image_views` (
	`id` int AUTO_INCREMENT NOT NULL,
	`imageId` int NOT NULL,
	`viewedAt` timestamp NOT NULL DEFAULT (now()),
	`userAgent` text,
	`ipHash` varchar(64),
	CONSTRAINT `image_views_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tags` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(50) NOT NULL,
	`slug` varchar(50) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `tags_id` PRIMARY KEY(`id`),
	CONSTRAINT `tags_name_unique` UNIQUE(`name`),
	CONSTRAINT `tags_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
ALTER TABLE `image_tags` ADD CONSTRAINT `image_tags_imageId_images_id_fk` FOREIGN KEY (`imageId`) REFERENCES `images`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `image_tags` ADD CONSTRAINT `image_tags_tagId_tags_id_fk` FOREIGN KEY (`tagId`) REFERENCES `tags`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `image_views` ADD CONSTRAINT `image_views_imageId_images_id_fk` FOREIGN KEY (`imageId`) REFERENCES `images`(`id`) ON DELETE cascade ON UPDATE no action;
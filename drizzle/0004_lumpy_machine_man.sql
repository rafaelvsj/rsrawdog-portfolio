ALTER TABLE `images` ADD `medium_url` text;--> statement-breakpoint
ALTER TABLE `images` ADD `show_exif` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `images` ADD `camera` varchar(255);--> statement-breakpoint
ALTER TABLE `images` ADD `lens` varchar(255);--> statement-breakpoint
ALTER TABLE `images` ADD `focal_length` varchar(50);--> statement-breakpoint
ALTER TABLE `images` ADD `aperture` varchar(50);--> statement-breakpoint
ALTER TABLE `images` ADD `shutter_speed` varchar(50);--> statement-breakpoint
ALTER TABLE `images` ADD `iso` varchar(50);
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const date = z
	.string()
	.or(z.date())
	.transform((value) => new Date(value))
	.refine((value) => !Number.isNaN(value.getTime()), {
		message: "Use a valid date such as 2026-08-23.",
	});
const requiredText = z.string().trim().min(1, "This field cannot be empty.");

const writing = defineCollection({
	loader: glob({ base: "./content/writing", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		title: requiredText,
		publishedAt: date,
		category: z.enum(["technical", "personal", "self-awareness", "learning"]).default("personal"),
		draft: z.boolean().default(true),
	}),
});

const project = defineCollection({
	loader: glob({ base: "./content/projects", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		name: requiredText,
		description: requiredText,
		repository: z.url().optional(),
		draft: z.boolean().default(true),
	}),
});

const page = defineCollection({
	loader: glob({ base: "./content/pages", pattern: "*/about.md" }),
	schema: z.object({ title: requiredText, description: requiredText }),
});

export const collections = { writing, project, page };

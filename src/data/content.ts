import { type CollectionEntry, getCollection } from "astro:content";
import type { Locale } from "@/types";

export const contentSlug = (id: string, locale: Locale) =>
	id.replace(new RegExp(`^${locale}/`), "").replace(/\/index$/, "");

export async function getWriting(locale: Locale) {
	return (
		await getCollection("writing", ({ id, data }) => id.startsWith(`${locale}/`) && !data.draft)
	).sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export function getProjects(locale: Locale) {
	return getCollection("project", ({ id, data }) => id.startsWith(`${locale}/`) && !data.draft);
}

export function writingExcerpt(entry: CollectionEntry<"writing">) {
	const text = (entry.body ?? "")
		.replace(/^\s*(?:#{1,6}\s+.*|---)\s*$/gm, "")
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/[*_`]/g, "")
		.replace(/\s+/g, " ")
		.trim();
	return text.length > 200 ? `${text.slice(0, 200).replace(/\s+\S*$/, "")}…` : text;
}

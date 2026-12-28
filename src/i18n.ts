import type { Locale } from "@/types";

export const locales: Locale[] = ["fa", "en"];
export const isLocale = (value: string | undefined): value is Locale =>
	value === "fa" || value === "en";
export const otherLocale = (locale: Locale): Locale => (locale === "fa" ? "en" : "fa");
export const localePath = (locale: Locale, path = "") => `/${locale}/${path.replace(/^\//, "")}`;
export const switchLocalePath = (pathname: string, locale: Locale) =>
	pathname.replace(/^\/(fa|en)(?=\/|$)/, `/${otherLocale(locale)}`);

export const ui = {
	fa: {
		skip: "رفتن به محتوا",
		language: "EN",
		theme: "تغییر پوسته",
		search: "جست‌وجو",
		searchPlaceholder: "جست‌وجو در سایت…",
		latestWriting: "آخرین نوشته‌ها",
		writing: "نوشته‌ها",
		projects: "پروژه‌ها",
		about: "درباره من",
		intro:
			"من امیرحسینم. نرم‌افزار می‌سازم و می‌نویسم. اینجا خانه‌ی چیزهایی است که می‌سازم، یاد می‌گیرم و دوست دارم به یاد بسپارم.",
		noItems: "هنوز چیزی اینجا منتشر نشده است.",
		published: "منتشرشده در",
		updated: "به‌روزرسانی",
		technologies: "فناوری‌ها",
		website: "وب‌سایت",
		repository: "مخزن کد",
		categories: {
			technical: "فنی",
			personal: "مشاهده",
			"self-awareness": "خودشناسی",
			learning: "یادگیری",
		},
	},
	en: {
		skip: "Skip to content",
		language: "FA",
		theme: "Change theme",
		search: "Search",
		searchPlaceholder: "Search this site…",
		latestWriting: "Latest writing",
		writing: "Writing",
		projects: "Projects",
		about: "About",
		intro:
			"I’m Amir Hossein. I build software and write. This is a home for the things I make, learn, and want to remember.",
		noItems: "Nothing has been published here yet.",
		published: "Published",
		updated: "Updated",
		technologies: "Technologies",
		website: "Website",
		repository: "Source code",
		categories: {
			technical: "Technical",
			personal: "Observations",
			"self-awareness": "Self-awareness",
			learning: "Learning",
		},
	},
} as const;

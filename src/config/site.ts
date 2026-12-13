import { authors } from "./authors";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink extends NavLink {
  /** A file name from `src/icons/bootstrap`, used as `social-<name>`. */
  icon: string;
}

export const siteConfig = {
  name: "GDG on Campus · CTF Write-ups",
  title: "GDG on Campus CTF Write-ups | Learn. Build. Secure.",
  description:
  "Explore cybersecurity CTF challenges, technical write-ups, walkthroughs, and solutions from the GDG community.",
  siteUrl: "https://quietpages.xocoweb.workers.dev",
  language: "en",
  locale: "en_US",
  dateLocale: "en-US",
  socialImage: "/og-image.png",

  /** Used to estimate read time when a post has no `readingTime`. */
  wordsPerMinute: 220,

  email: "",

  /** Where "Join the chapter" buttons go, and the chapter's main site. */
  chapterUrl: "https://gdg.community.dev/",
  mainSiteUrl: "https://gdg-9lff.onrender.com",

  /**
   * POST endpoint for the contact form. Leave a value empty and that form runs in demo mode:
   * it validates and confirms, but sends nothing.
   */
  forms: {
    contact: "",
  },

  socials: [
    { label: "GitHub", href: "https://github.com/dragongirl22/gdg", icon: "github" },
  ] satisfies SocialLink[],
};

export const navigation: NavLink[] = [
  { label: "Write-ups", href: "/blog/" },
  { label: "Challenges", href: "/categories/" },
  ...(authors.length ? [{ label: "Contributors", href: "/authors/" }] : []),
  { label: "About GDG", href: "/about/" },
  { label: "Team login", href: "/login/" },
];

export const footerLinks: NavLink[] = [
  { label: "All write-ups", href: "/blog/" },
  ...(authors.length ? [{ label: "Contributors", href: "/authors/" }] : []),
  { label: "Tags", href: "/tags/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Team login", href: "/login/" },
  { label: "RSS feed", href: "/rss.xml" },
];

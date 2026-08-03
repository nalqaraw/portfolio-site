import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-black/10 px-6 py-8 text-center text-sm text-black/50 dark:border-white/10 dark:text-white/50">
      © {new Date().getFullYear()} {site.name}. Built with Next.js.
    </footer>
  );
}

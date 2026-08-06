import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line px-6 py-8 text-center text-sm text-muted">
      © {new Date().getFullYear()} {site.name}. Built with Next.js.
    </footer>
  );
}

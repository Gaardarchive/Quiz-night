import type { Dictionary } from "@/i18n";

interface SiteFooterProps {
  dictionary: Dictionary;
}

export function SiteFooter({ dictionary }: SiteFooterProps) {
  return (
    <footer className="mt-16 border-t border-cream/8">
      <div className="mx-auto flex max-w-[1600px] items-center justify-center px-5 py-7 text-center text-sm text-cream-muted/75 sm:px-8 lg:px-12">
        <p>{dictionary.footer.builtFor}</p>
      </div>
    </footer>
  );
}

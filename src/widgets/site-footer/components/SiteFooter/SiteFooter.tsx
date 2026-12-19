import { PLACEHOLDER_LABEL } from '@/shared/lib/placeholder-label';

export function SiteFooter() {
  return (
    <footer data-testid="site-footer" data-placeholder="true">
      <section id="contact" data-placeholder="true">
        {PLACEHOLDER_LABEL}
      </section>
    </footer>
  );
}

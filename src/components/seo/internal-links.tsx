import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface InternalLinksProps {
  title: string;
  links: { title: string; href: string; description?: string }[];
}

export function InternalLinks({ title, links }: InternalLinksProps) {
  return (
    <section className="py-12 border-t border-white/[0.06]" aria-labelledby="related-heading">
      <h2 id="related-heading" className="text-xl font-semibold text-white mb-6">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group glass-hover rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-white group-hover:text-nova-blue transition-colors">
                {link.title}
              </h3>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-nova-blue group-hover:translate-x-1 transition-all" aria-hidden="true" />
            </div>
            {link.description && (
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {link.description}
              </p>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}

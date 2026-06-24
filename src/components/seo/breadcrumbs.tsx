import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getBreadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const schemaItems = [
    { name: "Home", url: siteConfig.url },
    ...items.map((item) => ({
      name: item.name,
      url: item.href ? `${siteConfig.url}${item.href}` : siteConfig.url,
    })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getBreadcrumbSchema(schemaItems)),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-nova-blue transition-colors">
              Home
            </Link>
          </li>
          {items.map((item, i) => (
            <li key={item.name} className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" aria-hidden="true" />
              {item.href && i < items.length - 1 ? (
                <Link href={item.href} className="hover:text-nova-blue transition-colors">
                  {item.name}
                </Link>
              ) : (
                <span className="text-white/80" aria-current="page">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

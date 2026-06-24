import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { legalConfig } from "@/lib/legal-config";
import { Logo } from "@/components/shared/logo";
import { FooterCookieSettings } from "@/components/cookies/footer-cookie-settings";

const companyLinks = [
  { title: "Services", href: "/services" },
  { title: "Pricing", href: "/pricing" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
] as const;

const resourceLinks = [
  { title: "Lead Generation", href: "/lead-generation-for-service-businesses" },
  { title: "Local SEO", href: "/local-seo-for-service-businesses" },
  { title: "Google Business", href: "/google-business-profile-optimisation" },
  { title: "Mpumalanga", href: "/web-design-mpumalanga" },
  { title: "Limpopo", href: "/web-design-limpopo" },
  { title: "Free Guides", href: "/resources" },
] as const;

const bottomLegalLinks = [
  { title: "Privacy", href: "/privacy-policy" },
  { title: "POPIA", href: "/popia-policy" },
  { title: "Cookies", href: "/cookie-policy" },
  { title: "Terms", href: "/terms-of-service" },
  { title: "Disclaimer", href: "/disclaimer" },
  { title: "Accessibility", href: "/accessibility-statement" },
  { title: "Security", href: "/security-policy" },
] as const;

function FooterLinkList({
  title,
  links,
}: {
  title: string;
  links: readonly { title: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white mb-3">{title}</h2>
      <ul className="space-y-2">
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-muted-foreground hover:text-nova-blue transition-colors"
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const whatsappDigits = siteConfig.contact.whatsapp.replace(/\D/g, "");

  return (
    <footer className="border-t border-white/[0.06] bg-nova-black" role="contentinfo">
      <div className="container-narrow mx-auto section-padding !py-12 lg:!py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo size="lg" />
            <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
              {siteConfig.coreMessage}
            </p>
            <div className="mt-5 flex gap-4">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-nova-blue transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-nova-purple transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-nova-magenta transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterLinkList title="Company" links={companyLinks} />
          </div>

          <div className="lg:col-span-3">
            <FooterLinkList title="Resources" links={resourceLinks} />
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-3">Contact</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-nova-blue transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="hover:text-nova-blue transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-nova-blue transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/contact"
                  className="text-xs text-muted-foreground/70 hover:text-nova-blue transition-colors"
                >
                  Full details &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] space-y-3">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs text-muted-foreground/60">
              {legalConfig.footer.copyright} {legalConfig.footer.tradingLine}{" "}
              {legalConfig.footer.rightsReserved}
            </p>
            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground [&_button]:text-xs"
            >
              {bottomLegalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-nova-blue transition-colors"
                >
                  {item.title}
                </Link>
              ))}
              <FooterCookieSettings />
            </nav>
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground/40 max-w-3xl">
            {legalConfig.disclaimers.compliance}
          </p>
        </div>
      </div>
    </footer>
  );
}

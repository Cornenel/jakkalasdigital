"use client";

import Link from "next/link";
import { Phone, MessageCircle, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function StickyCTA() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-white/10 bg-nova-black/95 backdrop-blur-xl p-3"
      role="complementary"
      aria-label="Quick actions"
    >
      <div className="flex gap-2">
        <Button size="sm" className="flex-1" asChild>
          <Link href="/contact?type=audit">
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            Free Audit
          </Link>
        </Button>
        <Button size="sm" variant="outline" className="flex-1" asChild>
          <Link href="/contact">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Us
          </Link>
        </Button>
        <Button size="sm" variant="outline" asChild>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp us"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  linked?: boolean;
  priority?: boolean;
}

const sizeClasses = {
  sm: "h-10 sm:h-12",
  md: "h-12 sm:h-14 lg:h-16",
  lg: "h-14 sm:h-16 lg:h-20",
  xl: "h-16 sm:h-20 lg:h-24",
};

export function Logo({
  className,
  size = "md",
  linked = true,
  priority = false,
}: LogoProps) {
  const image = (
    <Image
      src="/logo.png"
      alt="Jakkallas Digital"
      width={1394}
      height={771}
      priority={priority}
      className={cn(
        "w-auto object-contain",
        sizeClasses[size],
        className
      )}
      style={{ maxWidth: "none" }}
    />
  );

  if (!linked) return image;

  return (
    <Link
      href="/"
      className="inline-flex items-center shrink-0 group"
      aria-label="Jakkallas Digital — Home"
    >
      <span className="transition-opacity duration-300 group-hover:opacity-90">
        {image}
      </span>
    </Link>
  );
}

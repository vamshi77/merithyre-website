import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "glass" | "ink" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,border-color,color,transform,box-shadow,translate] duration-200 active:translate-y-px";

const variants: Record<Variant, string> = {
  primary: "bg-white text-[#0b0b0c] hover:-translate-y-0.5 hover:bg-[#ecebe6] hover:shadow-[0_14px_30px_-14px_rgb(255_255_255/0.45)]",
  secondary: "border border-white/15 text-fg hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.06]",
  // On the bright hero gradient
  glass: "border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/[0.16]",
  // On light paper sections
  ink: "bg-ink text-white hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_14px_30px_-14px_rgb(0_0_0/0.5)]",
  ghost: "text-muted hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[15px]",
  md: "h-11 px-5 text-[15px]",
  lg: "h-[52px] px-7 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", size = "md", arrow, className, children, ...rest }: ButtonLinkProps) {
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  );
  if (href.startsWith("http")) {
    // Our own app (app.merithyre.ai) opens in the same tab; other sites open in a new one.
    const ours = /^https:\/\/([a-z0-9-]+\.)?merithyre\.ai(\/|$)/.test(href);
    return (
      <a
        href={href}
        className={buttonClasses(variant, size, className)}
        onClick={rest.onClick}
        {...(ours ? {} : { target: "_blank", rel: "noreferrer" })}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...rest}>
      {content}
    </Link>
  );
}

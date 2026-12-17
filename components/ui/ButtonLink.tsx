import Link from "next/link";

type Variant = "primary" | "secondary" | "light" | "outlineLight";

const variants: Record<Variant, string> = {
  primary: "bg-primary-700 text-white hover:bg-primary-800",
  secondary: "border-2 border-primary-700 bg-white text-primary-800 hover:bg-primary-50",
  light: "bg-white text-primary-800 hover:bg-primary-50",
  outlineLight: "border-2 border-white text-white hover:bg-white/10",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
};

/** Link styled as a button. 48px min height for comfortable tapping. */
export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors ${variants[variant]} ${className}`;

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

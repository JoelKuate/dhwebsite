import Link from "next/link";

const styles = {
  primary: "bg-accent text-white hover:bg-[#d8341f]",
  dark: "bg-ink text-white hover:bg-black",
  outline: "border border-neutral-300 text-ink hover:border-ink",
  white: "bg-white text-accent hover:bg-neutral-100",
} as const;

export default function Button({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-block rounded-md px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}

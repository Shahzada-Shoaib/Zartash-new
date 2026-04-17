import Link from "next/link";

type HeroActionButtonProps = {
  text: string;
  href?: string;
};

const buttonClasses = "bg-black px-8 py-3 text-white";
const buttonStyle = {
  fontFamily: "Helvetica, Arial, sans-serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: "12px",
  lineHeight: "14.4px",
  letterSpacing: "0.32px",
  textAlign: "center" as const,
  verticalAlign: "middle" as const,
  textTransform: "uppercase" as const,
};

export default function HeroActionButton({ text, href }: HeroActionButtonProps) {
  if (href) {
    return (
      <Link href={href} className={buttonClasses} style={buttonStyle}>
        {text}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={buttonClasses}
      style={buttonStyle}
    >
      {text}
    </button>
  );
}

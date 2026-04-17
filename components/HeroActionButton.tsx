type HeroActionButtonProps = {
  text: string;
};

export default function HeroActionButton({ text }: HeroActionButtonProps) {
  return (
    <button
      type="button"
      className="bg-black px-8 py-3 text-white"
      style={{
        fontFamily: "Helvetica, Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
        fontSize: "12px",
        lineHeight: "14.4px",
        letterSpacing: "0.32px",
        textAlign: "center",
        verticalAlign: "middle",
        textTransform: "uppercase",
      }}
    >
      {text}
    </button>
  );
}

export default function FooterCoutureBanner() {
  return (
    <section className="bg-white px-4 py-[clamp(6rem,15.67vw,18.75rem)] text-black sm:px-8 lg:px-12">
      <p
        className="mx-auto flex min-h-[clamp(6rem,7.5vw,9rem)] w-full max-w-[810px] items-center justify-center text-balance text-center uppercase"
        style={{
          fontFamily: "Bembo",
          fontWeight: 500,
          fontStyle: "normal",
          fontSize: "clamp(0.95rem, 0.95vw + 0.4rem, 1.5rem)",
          lineHeight: 1.208,
          letterSpacing: "1px",
        }}
      >
        Zartash Couture where every collection converges into timeless elegance,
        crafted for those who wear luxury as a language
      </p>
    </section>
  );
}

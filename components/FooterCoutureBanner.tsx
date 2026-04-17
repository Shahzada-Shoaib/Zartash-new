export default function FooterCoutureBanner() {
  return (
    <section className="bg-white px-4 py-[clamp(4rem,12vw,15.625rem)] text-black sm:px-8 lg:px-12">
      <p
        className="mx-auto max-w-[815px] text-balance text-center uppercase"
        style={{
          fontFamily: "Bembo",
          fontWeight: 500,
          fontStyle: "normal",
          fontSize: "clamp(0.8125rem, 2.2vw + 0.45rem, 1.5rem)",
          lineHeight: 1.208,
          letterSpacing: "1.2px",
        }}
      >
        Zartash Couture where every collection converges into timeless elegance,
        crafted for those who wear luxury as a language
      </p>
    </section>
  );
}

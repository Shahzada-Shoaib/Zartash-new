export default function FooterCoutureBanner() {
  return (
    <section className="bg-white px-4 py-12 text-black sm:px-8 lg:px-12">
      <p
        className="mx-auto flex  items-center justify-center text-balance text-center"
        style={{
          fontFamily: "Bembo",
          fontWeight: 500,
          fontStyle: "normal",
          fontSize: "clamp(0.95rem, 0.95vw + 0.4rem, 1.5rem)",
          lineHeight: 1.208,
          letterSpacing: "1px",
        }}
      >
        &quot;Zartash Couture where every collection converges into timeless elegance,<br/>
        crafted for those who wear luxury as a language&quot;
      </p>
    </section>
  );
}

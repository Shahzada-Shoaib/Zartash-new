const ANNOUNCEMENT_TEXT =
  "Ramadan Special Offer - Free Delivery on Orders Above Rs. 1500";

function MarqueeSegment({ isDuplicate }: { isDuplicate?: boolean }) {
  return (
    <span
      className="flex shrink-0 items-center whitespace-nowrap"
      aria-hidden={isDuplicate ? true : undefined}
    >
      {ANNOUNCEMENT_TEXT}{" "}
      <a
        href="/shop"
        className="ml-2 underline underline-offset-4 transition hover:text-zinc-300"
        tabIndex={isDuplicate ? -1 : undefined}
      >
        Shop now
      </a>
    </span>
  );
}

/** Full-viewport gap so two copies never sit side-by-side on wide screens. */
function MarqueeSpacer() {
  return (
    <span
      className="block w-screen max-w-none shrink-0 self-stretch"
      aria-hidden
    />
  );
}

export default function AnnouncementBar() {
  return (
    <div className="overflow-hidden bg-zinc-900 py-2 text-sm text-white">
      <div className="header-marquee-track">
        <MarqueeSegment />
        <MarqueeSpacer />
        <MarqueeSegment isDuplicate />
        <MarqueeSpacer />
      </div>
    </div>
  );
}

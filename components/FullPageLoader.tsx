import Image from "next/image";

export default function FullPageLoader() {
  return (
    <div
      data-full-page-loader="true"
      className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-100/55 backdrop-blur-[2px] dark:bg-zinc-950/50"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div
        className="relative h-11 w-[52px]"
        aria-hidden
      >
        <div className="loader-bird-dim absolute inset-0">
          <Image
            src="/bird.svg"
            alt=""
            fill
            className="object-contain"
            sizes="52px"
            priority
          />
        </div>
        <div className="loader-bird-fill-mask absolute inset-0">
          <Image
            src="/bird.svg"
            alt=""
            fill
            className="loader-bird-fill object-contain"
            sizes="52px"
            priority
          />
        </div>
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}

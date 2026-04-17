import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full bg-transparent">
      <div className="flex w-full items-center justify-between px-[10px] py-4">
        <a href="/" aria-label="Zartash home">
          <Image
            src="/zartash-logo.webp"
            alt="Zartash logo"
            width={190}
            height={54}
            priority
          />
        </a>
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2 text-zinc-100"
        >
          <span className="inline-flex flex-col gap-1" aria-hidden="true">
            <span className="h-0.5 w-4 bg-zinc-100" />
            <span className="h-0.5 w-4 bg-zinc-100" />
          </span>
          <span
            className="text-[14px] leading-[1] uppercase text-center align-middle"
            style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
          >
            MENU
          </span>
        </button>
      </div>
    </header>
  );
}

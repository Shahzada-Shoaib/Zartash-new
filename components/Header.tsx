import Image from "next/image";

const STORE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=ZARTASH+Couture";

type HeaderProps = {
  translucent?: boolean;
};

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.539 22.351a.75.75 0 0 1-.078-.077c-.26-.268-.516-.542-.76-.825-2.947-3.284-6.09-7.675-6.09-11.474C4.612 6.002 7.877 2.75 12 2.75s7.388 3.252 7.388 7.225c0 3.8-3.143 8.19-6.09 11.474-.244.283-.5.557-.76.825a.75.75 0 0 1-.078.077ZM15 10.25a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
      />
    </svg>
  );
}

export default function Header({ translucent = false }: HeaderProps) {
  return (
    <header className={`w-full ${translucent ? "bg-black/40" : "bg-black"}`}>
      <div className="grid w-full grid-cols-3 items-center px-[10px] py-4">
        <div className="flex justify-start">
          <a
            href={STORE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded p-2 text-zinc-100 transition hover:text-white"
            aria-label="Store location on Google Maps"
          >
            <LocationIcon className="h-6 w-6 shrink-0" />
          </a>
        </div>

        <div className="flex min-w-0 justify-center">
          <a href="/" aria-label="Zartash home" className="inline-flex shrink-0">
            <Image
              src="/zartash-logo.webp"
              alt="Zartash logo"
              width={190}
              height={54}
              priority
              style={{ width: "190px", height: "auto" }}
            />
          </a>
        </div>

        <div className="flex justify-end">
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
      </div>
    </header>
  );
}

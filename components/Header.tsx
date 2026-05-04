import Image from "next/image";
import Link from "next/link";
import CollectionsMenu from "@/components/CollectionsMenu";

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
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ease-out ${
        translucent ? "bg-black/40" : "bg-black"
      }`}
    >
      <div className="grid w-full grid-cols-3 items-center px-[10px] py-4">
        <div className="flex justify-start">
          <a
            href={STORE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded p-1.5 text-zinc-100 transition-colors hover:text-white motion-safe:active:scale-[0.96] motion-safe:hover:-translate-y-0.5 sm:p-2"
            aria-label="Store location on Google Maps"
          >
            <LocationIcon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
          </a>
        </div>

        <div className="flex min-w-0 justify-center">
          <div className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-[1.02]">
            <Link href="/" aria-label="Zartash home" className="inline-flex shrink-0">
              <Image
                src="/logo.png"
                alt="Zartash logo"
                width={320}
                height={91}
                priority
                fetchPriority="high"
                sizes="(max-width: 639px) min(90vw, 320px), (max-width: 1023px) 190px, 168px"
                className="h-auto w-[min(90vw,320px)] sm:w-[190px] lg:w-[168px]"
              />
            </Link>
          </div>
        </div>

        <div className="flex justify-end">
          <CollectionsMenu />
        </div>
      </div>
    </header>
  );
}

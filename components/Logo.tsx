import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({ eager = false, chip = false }: { eager?: boolean; chip?: boolean }) {
  return (
    <Link
      className={`inline-flex items-center ${chip ? "rounded-xl bg-white px-2.5 py-1" : ""}`}
      href="/"
      aria-label={`${site.name} home`}
    >
      <Image
        src="/logo.png"
        alt=""
        width={2031}
        height={774}
        sizes="140px"
        loading={eager ? "eager" : undefined}
        className={`block h-10 w-auto sm:h-11 ${chip ? "" : "mix-blend-multiply"}`}
      />
    </Link>
  );
}

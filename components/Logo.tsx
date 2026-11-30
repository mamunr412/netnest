import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({ eager = false }: { eager?: boolean }) {
  return (
    <Link className="logo" href="/" aria-label={`${site.name} home`}>
      <Image
        src="/logo.png"
        alt=""
        width={2031}
        height={774}
        sizes="140px"
        loading={eager ? "eager" : undefined}
      />
    </Link>
  );
}

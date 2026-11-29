import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo() {
  return (
    <Link className="logo" href="/" aria-label={`${site.name} home`}>
      <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
        <g fill="none" stroke="#E2462F" strokeWidth="3" strokeLinecap="round">
          <path d="M5 29a15 15 0 0 1 30 0" />
          <path d="M10 29a10 10 0 0 1 20 0" />
          <path d="M15 29a5 5 0 0 1 10 0" />
        </g>
        <circle cx="20" cy="29" r="2.4" fill="#1F3A32" />
      </svg>
      <span className="logo-word">
        NETNEST<small>LLC</small>
      </span>
    </Link>
  );
}

import { Fragment } from "react";
import { tickerItems } from "@/lib/content";

function Items() {
  return (
    <>
      {tickerItems.map((t) => (
        <Fragment key={t}>
          <span>{t}</span>
          <span className="star" aria-hidden="true">
            &#10033;
          </span>
        </Fragment>
      ))}
    </>
  );
}

export default function Ticker() {
  return (
    <div className="ticker" aria-label="Platforms and promotion topics">
      <div className="ticker-track">
        <Items />
        <span aria-hidden="true" style={{ display: "contents" }}>
          <Items />
        </span>
      </div>
    </div>
  );
}

const cardClass = "h-6 w-auto sm:h-7";

function Visa() {
  return (
    <svg viewBox="0 0 48 30" className={cardClass} role="img" aria-label="Visa">
      <rect width="48" height="30" rx="4" fill="#fff" />
      <text
        x="24"
        y="20.5"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="14"
        fontWeight="900"
        fontStyle="italic"
        letterSpacing="-0.5"
        fill="#1A1F71"
      >
        VISA
      </text>
    </svg>
  );
}

function Mastercard() {
  return (
    <svg viewBox="0 0 48 30" className={cardClass} role="img" aria-label="Mastercard">
      <rect width="48" height="30" rx="4" fill="#fff" />
      <circle cx="19" cy="15" r="9" fill="#EB001B" />
      <circle cx="29" cy="15" r="9" fill="#F79E1B" />
      <path d="M24 7.5a9 9 0 0 1 0 15a9 9 0 0 1 0-15z" fill="#FF5F00" />
    </svg>
  );
}

function Amex() {
  return (
    <svg viewBox="0 0 48 30" className={cardClass} role="img" aria-label="American Express">
      <rect width="48" height="30" rx="4" fill="#006FCF" />
      <text
        x="24"
        y="19.5"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="11"
        fontWeight="900"
        letterSpacing="0.5"
        fill="#fff"
      >
        AMEX
      </text>
    </svg>
  );
}

export default function PaymentIcons() {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-white/60">We accept</span>
      <ul className="flex items-center gap-2" aria-label="Accepted payment methods">
        <li><Visa /></li>
        <li><Mastercard /></li>
        <li><Amex /></li>
      </ul>
    </div>
  );
}

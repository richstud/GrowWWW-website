// "Get it on Google Play" badge for the GrowWWW app, drawn inline (no image download, so it
// costs nothing to load). Black rounded rectangle, grey outline, Play logo and white text.
export const PLAY_URL = "https://play.google.com/store/apps/details?id=in.growwww.app";

export function GooglePlayBadge({ height = 44, className = "" }: { height?: number; className?: string }) {
  return (
    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get the GrowWWW app on Google Play"
      className={`inline-block rounded-[10px] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
    >
      <svg height={height} viewBox="0 0 180 53" aria-hidden="true" style={{ display: "block", width: "auto" }}>
        <rect x="0.5" y="0.5" width="179" height="52" rx="8" fill="#000" stroke="#a6a6a6" />
        <g transform="translate(13 10)">
          <path d="M1.3.6 17.5 16.5 1.3 32.4C.8 32 .5 31.3.5 30.4V2.6C.5 1.7.8 1 1.3.6Z" fill="#00a0ff" />
          <path d="M22.9 21.9 17.5 16.5 22.9 11.1l6.5 3.7c1.9 1.1 1.9 2.8 0 3.9l-6.5 3.2Z" fill="#ffd500" />
          <path d="M22.9 21.9 17.5 16.5 1.3 32.4c.6.6 1.6.7 2.7.1l18.9-10.6Z" fill="#ff3a44" />
          <path d="M22.9 11.1 4 .5C2.9-.1 1.9 0 1.3.6l16.2 15.9 5.4-5.4Z" fill="#00f076" />
        </g>
        <text x="52" y="21" fill="#fff" fontFamily="'Hanken Grotesk', Arial, sans-serif" fontSize="9.5" fontWeight="500" letterSpacing=".8">GET IT ON</text>
        <text x="51" y="41" fill="#fff" fontFamily="'Hanken Grotesk', Arial, sans-serif" fontSize="21" fontWeight="600" letterSpacing="-.2">Google Play</text>
      </svg>
    </a>
  );
}

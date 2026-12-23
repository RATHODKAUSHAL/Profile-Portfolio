import { siteConfig } from "@/lib/site";

// Shown once per browser session: "Kaushal Rathod" is written out in script,
// then the overlay fades away. Timing is pure CSS (see .signature-loader in
// globals.css), so it always finishes, even without JavaScript.
// The inline script runs before first paint: on later page loads in the same
// session it marks <html> so the overlay is hidden before it can flash.
export const signatureSeenScript = `try{if(sessionStorage.getItem("signature-seen")){document.documentElement.setAttribute("data-signature-seen","")}else{sessionStorage.setItem("signature-seen","1")}}catch(e){}`;

export default function SignatureLoader() {
  return (
    <div className="signature-loader" aria-hidden="true">
      <div>
        <svg
          className="signature-svg"
          viewBox="0 0 900 260"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="signature-ink" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#0a0a0a" />
              <stop offset="55%" stopColor="#404040" />
              <stop offset="100%" stopColor="#737373" />
            </linearGradient>
            {/* Soft "pen tip" edge for the left-to-right reveal. */}
            <linearGradient id="signature-pen" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="92%" stopColor="#fff" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="signature-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="260">
              <rect className="signature-reveal" x="0" y="0" width="900" height="260" fill="url(#signature-pen)" />
            </mask>
          </defs>
          <g mask="url(#signature-reveal)">
            <text
              className="signature-text"
              x="450"
              y="165"
              textAnchor="middle"
            >
              {siteConfig.author.name}
            </text>
            <path
              className="signature-underline"
              d="M180 205 C 330 190, 560 188, 735 200"
            />
          </g>
        </svg>
        <p className="signature-caption">{siteConfig.author.role}</p>
      </div>
    </div>
  );
}

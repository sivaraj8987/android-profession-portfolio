import type { SVGProps } from "react";

export const WHATSAPP_URL =
  "https://wa.me/919787492903?text=Hi%20Sivaraj%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.";

/** Minimal brand icon for WhatsApp links. */
const WhatsAppIcon = ({ className = "h-4 w-4", ...props }: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
    {...props}
  >
    <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.97.57 3.89 1.66 5.54L2.04 22l4.6-1.56A9.97 9.97 0 0 0 12.03 22c5.52 0 10.01-4.48 10.01-10S17.55 2 12.03 2zm5.82 14.23c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.25-4.81-4.18-4.96-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.03.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.14.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
  </svg>
);

export default WhatsAppIcon;

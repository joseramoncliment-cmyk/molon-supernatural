import type { SigilId } from "@/data/types";

interface SigilArtProps {
  id: SigilId;
  className?: string;
}

export function SigilArt({ id, className = "w-10 h-10" }: SigilArtProps) {
  switch (id) {
    case "anti-posesion":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Estrella Anti-Posesión"
        >
          <circle cx="50" cy="50" r="34" />
          <polygon points="50,18 60,40 84,42 66,57 71,81 50,69 29,81 34,57 16,42 40,40" />
          <line x1="50" y1="6" x2="50" y2="16" />
          <line x1="50" y1="84" x2="50" y2="94" />
          <line x1="6" y1="50" x2="16" y2="50" />
          <line x1="84" y1="50" x2="94" y2="50" />
          <line x1="19" y1="19" x2="26" y2="26" />
          <line x1="74" y1="74" x2="81" y2="81" />
          <line x1="81" y1="19" x2="74" y2="26" />
          <line x1="26" y1="74" x2="19" y2="81" />
        </svg>
      );
    case "trampa-diablo":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Trampa del Diablo"
        >
          <circle cx="50" cy="50" r="42" />
          <circle cx="50" cy="50" r="35" strokeDasharray="6 4" />
          <polygon points="50,12 72,81 14,38 86,38 28,81" />
          <circle cx="50" cy="50" r="9" />
        </svg>
      );
    case "hombres-de-letras":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Estrella de los Hombres de Letras"
        >
          <circle cx="50" cy="50" r="40" />
          <polygon points="50,12 62,38 88,50 62,62 50,88 38,62 12,50 38,38" />
          <circle cx="50" cy="50" r="14" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
        </svg>
      );
    case "marca-de-cain":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Marca de Caín"
        >
          <path d="M50 16 L36 84" />
          <path d="M50 16 L64 84" />
          <path d="M24 54 L76 54" />
          <path d="M38 24 C44 10, 56 10, 62 24" />
        </svg>
      );
    case "destierro-angelical":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Sigilo de Destierro Angelical"
        >
          <circle cx="50" cy="50" r="12" />
          <path d="M50 38 L50 12 M42 20 L58 20" />
          <path d="M50 62 L50 88 M38 80 Q50 70 62 80" />
          <path d="M38 50 L14 50 M22 38 L22 62" />
          <path d="M62 50 L86 50 M78 38 Q70 50 78 62" />
        </svg>
      );
    case "sello-salomon":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Llave de Salomón"
        >
          <circle cx="50" cy="50" r="42" />
          <polygon points="50,14 82,69 18,69" />
          <polygon points="50,86 82,31 18,31" />
          <circle cx="50" cy="50" r="10" />
        </svg>
      );
    case "sigilo-enoquiano":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Runa Enoquiana"
        >
          <path d="M26 20 L74 20 L50 50 L74 80 L26 80" />
          <line x1="50" y1="12" x2="50" y2="88" />
          <circle cx="26" cy="20" r="4" fill="currentColor" />
          <circle cx="74" cy="20" r="4" fill="currentColor" />
          <circle cx="26" cy="80" r="4" fill="currentColor" />
          <circle cx="74" cy="80" r="4" fill="currentColor" />
        </svg>
      );
    case "circulo-sal":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Círculo de Sal"
        >
          <circle cx="50" cy="50" r="39" strokeDasharray="3 7" strokeWidth="5" />
          <circle cx="50" cy="50" r="31" strokeWidth="2.2" opacity="0.7" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
          <circle cx="33" cy="37" r="1.8" fill="currentColor" />
          <circle cx="67" cy="39" r="1.8" fill="currentColor" />
          <circle cx="40" cy="67" r="1.8" fill="currentColor" />
          <circle cx="64" cy="64" r="1.8" fill="currentColor" />
        </svg>
      );
    case "puerta-infierno":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Trampa Ferroviaria de Colt"
        >
          <polygon points="50,12 88,50 50,88 12,50" strokeWidth="3.5" />
          <line x1="20" y1="20" x2="80" y2="80" strokeDasharray="5 5" />
          <line x1="80" y1="20" x2="20" y2="80" strokeDasharray="5 5" />
          <circle cx="50" cy="12" r="5" fill="currentColor" />
          <circle cx="88" cy="50" r="5" fill="currentColor" />
          <circle cx="50" cy="88" r="5" fill="currentColor" />
          <circle cx="12" cy="50" r="5" fill="currentColor" />
          <rect x="42" y="42" width="16" height="16" />
        </svg>
      );
    case "marca-tulpa":
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-label="Sigilo del Tulpa"
        >
          <circle cx="50" cy="50" r="36" strokeDasharray="10 4" />
          <path d="M50 18 L50 82" />
          <path d="M22 36 Q50 58 78 36" />
          <path d="M28 66 Q50 44 72 66" />
          <circle cx="50" cy="24" r="4" fill="currentColor" />
        </svg>
      );
  }
}

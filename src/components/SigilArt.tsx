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
  }
}

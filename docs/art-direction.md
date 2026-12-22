# Dirección de Arte — Molón Supernatural

## 1. Concepto Visual
La interfaz evoca la sensación de abrir el **Diario de John Winchester** sobre una mesa de madera oscura del **Búnker de los Hombres de Letras**, en una carretera nocturna de Kansas.

- **Atmósfera:** Oscura, cálida, táctil y nostálgica (cuero gastado, bronce envejecido, papel amarillento, brasas de sal quemada y destellos de gracia angelical).
- **Estilo de tarjetas:** Bordes finos color bronce/ámbar, sombreado suave, tipografía de máquina de escribir para pistas de campo y sellos inclinados de tinta roja (*"CAZADO"*, *"INFERNAL"*).

---

## 2. Paleta de Colores

| Rol | Nombre | Hex | Uso |
| :--- | :--- | :---: | :--- |
| Fondo principal | Asfalto Nocturno | `#0D0C0B` | Fondo global de la web |
| Superficie primaria | Cuero Oscuro | `#171412` | Navbar, contenedores, modales |
| Superficie secundaria | Mesa del Búnker | `#221D19` | Tarjetas de juegos y preguntas |
| Texto principal | Pergamino Claro | `#F3ECE1` | Lectura principal sobre oscuro |
| Papel envejecido | Página del Diario | `#E8DCC4` | Acentos de notas, etiquetas y tarjetas de diario |
| Acento principal | Fuego / Ámbar Sal | `#D97706` | CTAs principales, rachas y destacados |
| Acento peligro / pacto | Sangre Demoníaca | `#991B1B` | Pacto en la Encrucijada, vidas perdidas, sello CAZADO |
| Acento angelical | Gracia Celestial | `#38BDF8` | Pistas de Castiel, categorías arcanas |
| Acento metálico | Bronce del Búnker | `#A88952` | Bordes sutiles, divisores y detalles tipográficos |

---

## 3. Tipografía (`next/font/google`)
- **Títulos y marca:** `Cinzel` (serif cinematográfica y solemne).
- **Notas de campo, pistas y citas:** `Special Elite` (estética de máquina de escribir gastada).
- **Interfaz y lectura rápida:** `Inter` (sans-serif limpia y legible en móvil).

---

## 4. Estrategia de Activos (Libre de Copyright)
Para evitar problemas de derechos de autor con fotogramas de Warner Bros / The CW:
- **Símbolos y sigilos:** SVG vectoriales propios e minimalistas (`src/components/SigilArt.tsx`):
  - Estrella Anti-Posesión
  - Trampa del Diablo
  - Estrella Acuariana de los Hombres de Letras
  - Marca de Caín
  - Sigilo de Destierro Angelical
- **Iconografía de interfaz:** `lucide-react` con trazos finos y consistentes.
- **Micro-interacciones:**
  - Sello animado *"CAZADO"* (rotación y escala rápida al acertar en el Maletero).
  - Pulso del medidor EMF (`green -> amber -> red`).
  - Viñeta radial sutil y cuadrícula tenue estilo plano del búnker en el fondo.

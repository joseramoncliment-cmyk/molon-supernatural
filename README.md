# Molón Supernatural 🤘

> *"Saving people, hunting things, the family business."*

Aplicación web de **Juegos Reunidos Winchester** inspirada en *Supernatural*. Construida con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS v4**, lista para desplegar en **Vercel**.

---

## 🎮 Juegos incluidos (PoC 1)

- **El Maletero Winchester** (`/juegos/maletero`): Alerta EMF + contrarreloj. Identifica la criatura y saca el arma o ritual correcto del maletero del Impala '67 antes de que se acabe el tiempo.
- **Trivial del Cazador** (`/juegos/trivial`): Preguntas por categorías (*Bestiario*, *Episodios*, *Citas*, *Arsenal*, *Rock*) con comodines de lore (*Llamar a Bobby* 50/50 y *Pista de Castiel*).
- **Pacto en la Encrucijada** (`/juegos/encrucijada`): Apuesta tus puntos acumulados (doble o nada) contra Crowley con una pregunta de nivel *infernal*.

### Próximamente (PoC 2)
- **Parejas del Bestiario**: Memory lógico (*Criatura ↔ Debilidad*, *Personaje ↔ Reliquia*).
- **El Grimorio**: Reconocimiento visual de sigilos SVG y pistas progresivas.

---

## 📚 Documentación del Proyecto

- [Lore y Base de Datos](docs/lore.md)
- [Diseño de Juegos y Roadmap](docs/game-design.md)
- [Dirección de Arte](docs/art-direction.md)

---

## 🗂 Estructura del Repositorio

```text
molon-supernatural/
├── docs/                  # Lore, game design y dirección de arte
├── src/
│   ├── app/               # Páginas Next.js App Router
│   │   ├── page.tsx       # Diario del Cazador (Hub)
│   │   └── juegos/        # Maletero, Trivial y Encrucijada
│   ├── components/        # Navbar y sigilos SVG propios (SigilArt)
│   ├── data/              # Bestiario, armas, trivial y sigilos tipados
│   └── lib/               # Persistencia de perfil y rangos (localStorage)
```

---

## 🚀 Desarrollo Local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Verificación y Build

```bash
npm run lint
npm run build
```

---

## ▲ Despliegue en Vercel

1. Importa el repositorio `joseramoncliment-cmyk/molon-supernatural` en [Vercel](https://vercel.com/new).
2. Vercel detectará automáticamente **Next.js** sin necesidad de configuración extra.
3. Pulsa **Deploy**. Cada push a `main` generará un despliegue de producción y cada rama tendrá su preview URL.

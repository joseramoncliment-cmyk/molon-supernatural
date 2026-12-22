# Game Design Document — Molón Supernatural

## 1. Visión General
**Molón Supernatural** es un hub web de *"Juegos Reunidos Winchester"* desplegado en **Vercel**. Reúne minijuegos rápidos, rejugables y temáticos donde todo gira en torno al lore, los objetos y la atmósfera de *Supernatural*.

- **Plataforma:** Web responsive (móvil y escritorio).
- **Idioma:** Español (España).
- **Persistencia PoC 1:** `localStorage` en cliente (sin necesidad de registro para jugar).

---

## 2. Progresión y Perfil del Cazador

El usuario acumula **puntos de caza** (almas/exp) jugando en cualquiera de los modos y sube de rango:

| Rango | Puntos mínimos | Descripción |
| :--- | :---: | :--- |
| **Novato de Carretera** | 0 | Acabas de leer el Diario de John por primera vez. |
| **Cazador** | 250 | Ya sabes echar sal en el umbral y distinguir un vampiro de un cambiaformas. |
| **Hombre de Letras** | 600 | Dominas los grimorios, el Búnker y los hechizos arcanos. |
| **Leyenda Winchester** | 1.200 | Ni Lucifer ni Chuck pueden seguirte el ritmo. |

Estadísticas guardadas en `HunterProfile`:
- `points`: Saldo actual (se incrementa al jugar y se apuesta en la Encrucijada).
- `gamesPlayed`: Partidas completadas.
- `bestMaleteroStreak`: Mejor racha en *El Maletero Winchester*.
- `bestTriviaScore`: Mejor puntuación en *Trivial del Cazador*.
- `dealsWon` / `dealsLost`: Pactos ganados y perdidos contra Crowley.

---

## 3. Cartel Oficial v1

### 3.1. El Maletero Winchester *(PoC 1 — Jugable)*
- **Inspiración:** Arcade de reflejos contrarreloj.
- **Premisa:** Suena la alerta EMF. Aparece una amenaza del bestiario con sus pistas de campo y debes abrir el maletero del Impala '67 y elegir el arma/ritual correcto entre 4 opciones antes de que se agote el tiempo.
- **Reglas:**
  - 3 vidas (impactos perdidos).
  - Temporizador base de 7 s que baja gradualmente según sube la racha (hasta un mínimo de 4 s).
  - Multiplicador de puntuación por racha (`x1`, `x2`, `x3`...).
  - Feedback inmediato: sello **"CAZADO"** al acertar o destello rojo EMF al fallar, acompañado de la nota de lore.

### 3.2. Trivial del Cazador *(PoC 1 — Jugable)*
- **Inspiración:** Trivia Crack / Quiz por categorías.
- **Categorías:** `Bestiario`, `Episodios`, `Citas`, `Arsenal`, `Rock` (o modo mixto `Todas`).
- **Comodines (por partida):**
  - **Llamar a Bobby (50/50):** 1 uso. Elimina dos respuestas incorrectas con una frase típica de Bobby.
  - **Pista de Castiel:** 2 usos. Muestra una pista literal y angelical antes de responder.
- **Puntuación:** +15 puntos por acierto (o +25 si la pregunta es de dificultad *infernal*), con explicación de lore tras cada respuesta.

### 3.3. Pacto en la Encrucijada *(PoC 1 — Jugable)*
- **Inspiración:** Riesgo / Doble o Nada transversal.
- **Premisa:** Crowley te espera a medianoche. Apuestas tus puntos acumulados (25, 50, 100 o *All-in*) a una única pregunta de nivel **infernal**.
- **Mecánica de seguridad:** Si tienes menos de 25 puntos, Crowley te concede 25 *"almas a crédito"* para que puedas jugar el pacto en cualquier momento.
- **Resultado:** Acertar **dobla la apuesta** (+apuesta al saldo). Fallar te cuesta la apuesta (−apuesta del saldo, sin bajar de 0).

### 3.4. Parejas del Bestiario *(PoC 2 — En desarrollo)*
- **Inspiración:** Memory / Matching lógico.
- **Giro:** No se emparejan cartas idénticas, sino pares relacionados:
  - *Criatura ↔ Debilidad* (ej. Leviatán ↔ Bórax).
  - *Personaje ↔ Reliquia* (ej. Castiel ↔ Gabardina / Espada de Ángel).
  - *Símbolo ↔ Función* (ej. Trampa del Diablo ↔ Atrapa demonios).

### 3.5. El Grimorio / Identifica la Pista *(PoC 2 — En desarrollo)*
- **Inspiración:** Framed / Guess the Game.
- **Mecánica:** Reconocer sigilos SVG, siluetas y recortes estilo *Diario de John* con pistas progresivas (forma parcial → detalle → revelación completa).

---

## 4. Roadmap v2 (Post-v1)
1. **Conexiones del Búnker:** Tablero estilo *NYT Connections* de 16 cartas en 4 grupos secretos.
2. **Winchesterdle:** Reto diario estilo Wordle/Loldle con pistas de especie, temporada, bando y estado.
3. **El Bucle del Martes (*Mystery Spot*):** Mini-aventura absurda de decisiones rápidas para salvar a Dean mientras suena *Heat of the Moment*.
4. **Radar EMF:** Buscaminas sobrenatural para encontrar huesos encantados antes de despertar espíritus.
5. **Multijugador en sala:** Salas con código para competir en Trivial y Maletero del Impala en tiempo real.

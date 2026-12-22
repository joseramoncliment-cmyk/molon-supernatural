import type { Weapon, WeaponId } from "./types";

export const WEAPONS: Weapon[] = [
  {
    id: "sal-y-mechero",
    name: "Sal y Mechero",
    shortDesc: "Desentierra los restos, cúbrelos de sal gorda y préndeles fuego.",
    tag: "Ritual",
  },
  {
    id: "machete",
    name: "Machete",
    shortDesc: "Corte limpio a la altura del cuello. Clásico de carretera.",
    tag: "Filo",
  },
  {
    id: "plata",
    name: "Balas / Hoja de Plata",
    shortDesc: "Metal puro directo al corazón. Infalible en luna llena.",
    tag: "Metal",
  },
  {
    id: "cuchillo-ruby",
    name: "Cuchillo de Ruby",
    shortDesc: "Hoja ancestral grabada para despachar demonios comunes.",
    tag: "Reliquia",
  },
  {
    id: "espada-angel",
    name: "Espada de Ángel",
    shortDesc: "Daga triangular forjada en el Cielo. Útil contra seres celestiales.",
    tag: "Celestial",
  },
  {
    id: "el-colt",
    name: "El Colt",
    shortDesc: "Revólver de Samuel Colt (1835). Mata casi cualquier cosa en la creación.",
    tag: "Leyenda",
  },
  {
    id: "borax",
    name: "Bórax + Machete",
    shortDesc: "Quema la piel de ciertas abominaciones y prepara la decapitación.",
    tag: "Químico",
  },
  {
    id: "fuego",
    name: "Fuego Intenso",
    shortDesc: "Bengala o lanzallamas casero. Nada sobrevive a cenizas puras.",
    tag: "Térmico",
  },
  {
    id: "cuchillo-cordero",
    name: "Plata + Sangre de Cordero",
    shortDesc: "Hoja consagrada específicamente para criaturas de los deseos.",
    tag: "Ritual",
  },
  {
    id: "agua-bendita",
    name: "Agua Bendita",
    shortDesc: "Quema como ácido a los poseídos y expone demonios ocultos.",
    tag: "Sagrado",
  },
  {
    id: "escopeta-sal",
    name: "Escopeta de Sal",
    shortDesc: "Cartuchos cargados con sal gorda para dispersar apariciones.",
    tag: "Defensa",
  },
  {
    id: "daga-bronce",
    name: "Daga de Bronce",
    shortDesc: "Debe bañarse en la sangre de la propia víctima para funcionar.",
    tag: "Ritual",
  },
];

export const WEAPON_MAP: Record<WeaponId, Weapon> = WEAPONS.reduce(
  (acc, weapon) => {
    acc[weapon.id] = weapon;
    return acc;
  },
  {} as Record<WeaponId, Weapon>,
);

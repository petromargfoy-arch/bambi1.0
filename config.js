// =============================================================
//  ARCHIVO PRINCIPAL DE CONFIGURACIÓN - CASONA JAIDI
//  Edita este archivo para cambiar precios, fotos, productos, etc.
// =============================================================

const NEGOCIO = {
  nombre: "Casona Jaidi",
  apodo: "Bambi",
  eslogan: "El sabor tradicional de Sogamoso",
  descripcion: "Más de décadas trayendo la auténtica comida colombiana a tu mesa. Reconocidos en Sogamoso por nuestras empanadas, lechona y los sabores que te llevan a casa.",

  whatsapp: "573227231924",
  telefono: "3227231924",
  direccion: "Calle 11 #8-85, Sogamoso · C.C. Puente Vedra Local 103",

  horarios: [
    { dia: "Lunes – Martes",  hora: "7:00 AM – 8:00 PM" },
    { dia: "Miércoles",       hora: "7:00 AM – 8:00 PM 🥔 Pastel de yuca" },
    { dia: "Jueves",          hora: "7:00 AM – 8:00 PM" },
    { dia: "Viernes",         hora: "7:00 AM – 9:00 PM 🎉 Lechona" },
    { dia: "Sábado",          hora: "7:00 AM – 9:00 PM" },
    { dia: "Domingo",         hora: "8:00 AM – 7:00 PM" },
  ],

  instagram: "",
  facebook:  "",
  tiktok:    "",
};

// =============================================================
//  CATEGORÍAS DEL MENÚ
// =============================================================
const CATEGORIAS = [
  { id: "todo",             nombre: "Todo el menú"      },
  { id: "empanadas",        nombre: "Empanadas"          },
  { id: "tamales",          nombre: "Tamales"            },
  { id: "lechonas",         nombre: "Lechona"            },
  { id: "otros",            nombre: "Otros"              },
  { id: "bebidas",          nombre: "Bebidas frías"      },
  { id: "bebidas-calientes",nombre: "Bebidas calientes"  },
];

// =============================================================
//  PRODUCTOS
// =============================================================
const PRODUCTOS = [

  // ── EMPANADAS ─────────────────────────────────────────────
  {
    id: 1,
    nombre:      "Empanada tradicional de carne",
    categoria:   "empanadas",
    descripcion: "La reina de Casona Jaidi. Frita, crujiente por fuera con relleno de carne tradicional.",
    precio:      3000,
    imagen:      "fotos/empanadas.jpeg",
    disponible:  true,
    destacado:   true,
    unidad:      "unidad",
  },
  {
    id: 2,
    nombre:      "Empanada horneada de pollo",
    categoria:   "empanadas",
    descripcion: "Horneada, más ligera y con delicioso relleno de pollo. Una opción diferente y muy sabrosa.",
    precio:      3500,
    imagen:      "fotos/empanada-horneada.jpeg",
    disponible:  true,
    destacado:   false,
    unidad:      "unidad",
  },

  // ── TAMALES ───────────────────────────────────────────────
  {
    id: 3,
    nombre:      "Tamal",
    categoria:   "tamales",
    descripcion: "Tamal tolimense tradicional, hecho con dedicación y sabor casero.",
    precio:      10000,
    imagen:      "fotos/tamal.jpeg",
    disponible:  true,
    destacado:   true,
    unidad:      "unidad",
  },

  // ── LECHONA ───────────────────────────────────────────────
  {
    id: 4,
    nombre:      "Lechona (porción)",
    categoria:   "lechonas",
    descripcion: "La auténtica lechona tolimense. Carne jugosa con cuero crujiente.",
    precio:      15000,
    imagen:      "fotos/lechona.jpeg",
    disponible:  true,
    destacado:   true,
    unidad:      "porción",
    nota:        "Solo disponible los viernes",
  },

  // ── OTROS ─────────────────────────────────────────────────
  {
    id: 5,
    nombre:      "Pastel de pollo",
    categoria:   "otros",
    descripcion: "Pastel de pollo jugoso, aromatizado con especias tradicionales.",
    precio:      4000,
    imagen:      "fotos/pastel-de-pollo.jpeg",
    disponible:  true,
    destacado:   false,
    unidad:      "unidad",
  },
  {
    id: 6,
    nombre:      "Pastel de yuca",
    categoria:   "otros",
    descripcion: "Pastel de yuca crujiente y delicioso. Solo los miércoles en Casona Jaidi.",
    precio:      4500,
    imagen:      "fotos/pastel-de-yuca.jpeg",
    disponible:  true,
    destacado:   false,
    unidad:      "unidad",
    nota:        "Solo disponible los miércoles",
  },
  {
    id: 7,
    nombre:      "Enchilada",
    categoria:   "otros",
    descripcion: "Enchilada casera con salsas tradicionales colombianas.",
    precio:      5000,
    imagen:      "",
    disponible:  true,
    destacado:   false,
    unidad:      "unidad",
  },
  {
    id: 8,
    nombre:      "San Pedrana",
    categoria:   "otros",
    descripcion: "Producto especial de época de San Pedro.",
    precio:      3000,
    imagen:      "",
    disponible:  false,  // ← cambia a true en época de San Pedro
    destacado:   false,
    unidad:      "unidad",
    nota:        "Solo en época de San Pedro",
  },

  // ── BEBIDAS FRÍAS ─────────────────────────────────────────
  {
    id: 9,
    nombre:      "Masato de maíz",
    categoria:   "bebidas",
    descripcion: "Masato de maíz artesanal, fermentado y preparado con la receta tradicional de siempre.",
    precio:      3000,
    imagen:      "fotos/masato.jpeg",
    disponible:  true,
    destacado:   false,
    unidad:      "vaso",
  },
  {
    id: 10,
    nombre:      "Avena cubana",
    categoria:   "bebidas",
    descripcion: "Avena cubana fría y cremosa. Refrescante y deliciosa, el acompañante perfecto.",
    precio:      5000,
    imagen:      "fotos/avena-cubana.jpeg",
    disponible:  true,
    destacado:   false,
    unidad:      "vaso",
  },
  {
    id: 11,
    nombre:      "Postobón",
    categoria:   "bebidas",
    descripcion: "Manzana · Naranja · Uva · Colombiana · Cuatro · y más. Dinos cuál quieres.",
    precio:      "3.000 – 9.000",
    imagen:      "fotos/postobon.jpeg",
    disponible:  true,
    destacado:   false,
    unidad:      "botella",
  },
  {
    id: 12,
    nombre:      "Coca-Cola",
    categoria:   "bebidas",
    descripcion: "Coca-Cola · Sprite · Cuatro · Agua · y más. Dinos cuál quieres.",
    precio:      "3.000 – 9.000",
    imagen:      "fotos/coca-cola.jpeg",
    disponible:  true,
    destacado:   false,
    unidad:      "botella",
  },

  // ── BEBIDAS CALIENTES ─────────────────────────────────────
  {
    id: 13,
    nombre:      "Bebidas calientes",
    categoria:   "bebidas-calientes",
    descripcion: "Tinto · Café · Capuchino · Chocolate · y más. Dinos cuál quieres.",
    precio:      "1.000 – 5.000",
    imagen:      "fotos/bebidas-calientes.jpeg",
    disponible:  true,
    destacado:   false,
    unidad:      "taza",
  },
];

// =============================================================
//  ESPECIALES / PROMOCIONES
// =============================================================
const ESPECIALES = [
  {
    titulo:         "Viernes de Lechona 🎉",
    descripcion:    "Todos los viernes preparamos la auténtica lechona tolimense. ¡Llega temprano porque se acaba!",
    disponibilidad: "Viernes desde las 11:00 AM – hasta agotar existencias",
    imagen:         "fotos/lechona.jpeg",
    color:          "#8B1A1A",
  },
  {
    titulo:         "Miércoles de Pastel de Yuca 🥔",
    descripcion:    "Cada miércoles tenemos el crujiente y delicioso pastel de yuca. ¡Un producto que no puedes perderte!",
    disponibilidad: "Solo los miércoles",
    imagen:         "fotos/pastel-de-yuca.jpeg",
    color:          "#C67C30",
  },
  {
    titulo:         "Desayunos con empanadas ☀️",
    descripcion:    "Empieza el día con las mejores empanadas de Sogamoso acompañadas de masato de maíz o avena cubana.",
    disponibilidad: "Todos los días desde las 7:00 AM",
    imagen:         "fotos/empanadas.jpeg",
    color:          "#5C7A2E",
  },
];

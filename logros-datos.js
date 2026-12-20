// Sistema de logros y recompensas de Maguiet Server List.
// Cada logro conseguido suma su recompensa a la puntuación del jugador.
// Las condiciones se calculan con los puntos base (niveles + packs), antes de sumar
// recompensas de logros, para evitar que un bonus active otros logros en cadena.

const CATEGORIAS = [
  { id: "progreso", nombre: "Progreso", desc: "Cada nivel completado te acerca al siguiente hito.", peso: 6 },
  { id: "puntos", nombre: "Puntos", desc: "Acumula puntos base de niveles y packs.", peso: 5 },
  { id: "dificultad", nombre: "Dificultad", desc: "Demuestra hasta dónde llega tu Hardest Completion.", peso: 6 },
  { id: "top", nombre: "La lista", desc: "Completa niveles que ocupan los puestos más altos.", peso: 5 },
  { id: "packs", nombre: "Packs", desc: "Completa packs enteros y consigue sus recompensas.", peso: 4 },
  { id: "variedad", nombre: "Variedad", desc: "Prueba diferentes dificultades.", peso: 3 },
  { id: "pioneros", nombre: "Pioneros", desc: "Sé de los primeros en completar un nivel.", peso: 4 },
  { id: "creadores", nombre: "Creación", desc: "Aporta niveles propios a la lista.", peso: 3 }
];

const LOGROS = [
  // Progreso: hasta 60 puntos por los hitos de completions.
  { id: "progreso-1", categoria: "progreso", nivel: 1, icono: "🎯", nombre: "Primer paso", desc: "Completa tu primer nivel de la lista.", tipo: "completions", valor: 1, recompensa: 10 },
  { id: "progreso-5", categoria: "progreso", nivel: 2, icono: "⚡", nombre: "En marcha", desc: "Completa 5 niveles distintos.", tipo: "completions", valor: 5, recompensa: 15 },
  { id: "progreso-10", categoria: "progreso", nivel: 3, icono: "🔥", nombre: "Constante", desc: "Completa 10 niveles distintos.", tipo: "completions", valor: 10, recompensa: 25 },
  { id: "progreso-20", categoria: "progreso", nivel: 4, icono: "💎", nombre: "Veterano", desc: "Completa 20 niveles distintos.", tipo: "completions", valor: 20, recompensa: 40 },
  { id: "progreso-35", categoria: "progreso", nivel: 5, icono: "🏆", nombre: "Leyenda del servidor", desc: "Completa 35 niveles distintos.", tipo: "completions", valor: 35, recompensa: 60 },

  // Hitos de puntos evaluados sin contar los propios bonus de logros.
  { id: "puntos-100", categoria: "puntos", nivel: 1, icono: "🪙", nombre: "Primeros puntos", desc: "Alcanza 100 puntos base.", tipo: "puntos", valor: 100, recompensa: 10 },
  { id: "puntos-500", categoria: "puntos", nivel: 2, icono: "💰", nombre: "Buen botín", desc: "Alcanza 500 puntos base.", tipo: "puntos", valor: 500, recompensa: 20 },
  { id: "puntos-1000", categoria: "puntos", nivel: 3, icono: "💸", nombre: "Mil puntos", desc: "Alcanza 1.000 puntos base.", tipo: "puntos", valor: 1000, recompensa: 30 },
  { id: "puntos-2500", categoria: "puntos", nivel: 4, icono: "💠", nombre: "Gran reserva", desc: "Alcanza 2.500 puntos base.", tipo: "puntos", valor: 2500, recompensa: 45 },
  { id: "puntos-5000", categoria: "puntos", nivel: 5, icono: "🌟", nombre: "Cinco mil", desc: "Alcanza 5.000 puntos base.", tipo: "puntos", valor: 5000, recompensa: 65 },

  // Dificultad: no se exige Insane ni Extreme Demon.
  { id: "dificultad-easy", categoria: "dificultad", nivel: 1, icono: "🐣", nombre: "Primer Demon", desc: "Tu Hardest Completion es Easy Demon o superior.", tipo: "hardest", valor: "Easy Demon", recompensa: 10 },
  { id: "dificultad-medium", categoria: "dificultad", nivel: 2, icono: "🦊", nombre: "Subiendo el nivel", desc: "Tu Hardest Completion es Medium Demon o superior.", tipo: "hardest", valor: "Medium Demon", recompensa: 25 },
  { id: "dificultad-hard", categoria: "dificultad", nivel: 3, icono: "🐺", nombre: "Jugador experto", desc: "Tu Hardest Completion es Hard Demon o superior.", tipo: "hardest", valor: "Hard Demon", recompensa: 50 },

  // Puestos: se elimina la exigencia de completar el nivel #1.
  { id: "top-25", categoria: "top", nivel: 1, icono: "📍", nombre: "A la vista", desc: "Completa un nivel del Top 25.", tipo: "puesto", valor: 25, recompensa: 15 },
  { id: "top-10", categoria: "top", nivel: 2, icono: "🚀", nombre: "Zona alta", desc: "Completa un nivel del Top 10.", tipo: "puesto", valor: 10, recompensa: 35 },
  { id: "top-5", categoria: "top", nivel: 3, icono: "👑", nombre: "Casi en la cima", desc: "Completa un nivel del Top 5.", tipo: "puesto", valor: 5, recompensa: 60 },

  // Packs: metas razonables; no hace falta completarlos todos.
  { id: "packs-1", categoria: "packs", nivel: 1, icono: "📦", nombre: "Un pack menos", desc: "Completa 1 pack entero.", tipo: "packs", valor: 1, recompensa: 20 },
  { id: "packs-2", categoria: "packs", nivel: 2, icono: "🎁", nombre: "Coleccionista", desc: "Completa 2 packs enteros.", tipo: "packs", valor: 2, recompensa: 40 },
  { id: "packs-3", categoria: "packs", nivel: 3, icono: "🗝️", nombre: "Pack master", desc: "Completa 3 packs enteros.", tipo: "packs", valor: 3, recompensa: 60 },

  // Variedad: se elimina la obligación de completar las cinco dificultades.
  { id: "variedad-2", categoria: "variedad", nivel: 1, icono: "🎲", nombre: "Un poco de todo", desc: "Completa niveles de 2 dificultades distintas.", tipo: "variedad", valor: 2, recompensa: 10 },
  { id: "variedad-3", categoria: "variedad", nivel: 2, icono: "🌈", nombre: "Versátil", desc: "Completa niveles de 3 dificultades distintas.", tipo: "variedad", valor: 3, recompensa: 25 },
  { id: "variedad-4", categoria: "variedad", nivel: 3, icono: "🧪", nombre: "Todoterreno", desc: "Completa niveles de 4 dificultades distintas.", tipo: "variedad", valor: 4, recompensa: 45 },

  // First victors: se conservan hitos pequeños y alcanzables.
  { id: "pionero-1", categoria: "pioneros", nivel: 1, icono: "⭐", nombre: "Abriendo camino", desc: "Sé la primera persona en completar un nivel.", tipo: "primeros", valor: 1, recompensa: 25 },
  { id: "pionero-3", categoria: "pioneros", nivel: 2, icono: "🧭", nombre: "Pionero", desc: "Sé la primera persona en completar 3 niveles.", tipo: "primeros", valor: 3, recompensa: 55 },

  // Creación: basta con aportar uno o dos niveles a la lista.
  { id: "creador-1", categoria: "creadores", nivel: 1, icono: "🎨", nombre: "Aportación", desc: "Ten 1 nivel propio en la lista.", tipo: "creados", valor: 1, recompensa: 15 },
  { id: "creador-2", categoria: "creadores", nivel: 2, icono: "🛠️", nombre: "Creador habitual", desc: "Ten 2 niveles propios en la lista.", tipo: "creados", valor: 2, recompensa: 35 }
];

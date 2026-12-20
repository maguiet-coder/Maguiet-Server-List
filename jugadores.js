// Cálculo común de jugadores y logros. Lo usan la Leaderboard y la página Logros.
// Necesita niveles.js y logros-datos.js cargados antes.
const Jug = (function () {
  const ORDEN_DIF = ["Easy Demon", "Medium Demon", "Hard Demon", "Insane Demon", "Extreme Demon"];
  const pts = (n) => Number(n) || 0;
  const logros = () => (typeof LOGROS === "undefined" ? [] : LOGROS);
  const categorias = () => (typeof CATEGORIAS === "undefined" ? [] : CATEGORIAS);
  const totalNiveles = () => (typeof NIVELES === "undefined" ? 0 : NIVELES.length);
  const fechaHoyISO = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
  const fechaISO = (valor) => {
    const s = String(valor || "").trim(); let y, m, d;
    let match = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (match) [, y, m, d] = match;
    else { match = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/); if (!match) return ""; [, d, m, y] = match; }
    y = Number(y); m = Number(m); d = Number(d);
    const fecha = new Date(Date.UTC(y, m - 1, d));
    if (fecha.getUTCFullYear() !== y || fecha.getUTCMonth() !== m - 1 || fecha.getUTCDate() !== d) return "";
    return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  };
  const packCaducado = (pack) => { const fin = fechaISO(pack && pack.fechaFin); return !!fin && fechaHoyISO() > fin; };
  const packsActivos = () => (typeof PACKS === "undefined" ? [] : PACKS).filter((p) => !packCaducado(p));
  const totalPacks = () => packsActivos().length;
  const packElegibleParaJugador = (pack, jugador) => {
    if (!packCaducado(pack)) return true;
    const nombre = String(jugador.nombre || "").trim().toLocaleLowerCase();
    const previos = Array.isArray(pack.completadosAntesDeCaducar) ? pack.completadosAntesDeCaducar : [];
    if (previos.some((x) => String(x || "").trim().toLocaleLowerCase() === nombre)) return true;
    const fin = fechaISO(pack.fechaFin);
    return pack.niveles.every((nivelNombre) => {
      const completion = jugador.completions.find((c) => c.nivel.nombre === nivelNombre);
      const fecha = fechaISO(completion && completion.fecha);
      return !!fecha && fecha <= fin;
    });
  };
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); // 10000 -> 10.000
  // Cuántas personas distintas se han pasado un nivel
  const victores = (nivel) => new Set((nivel.leaderboard || []).map((r) => String(r.jugador || "").trim().toLowerCase()).filter(Boolean)).size;
  // El nivel que menos puntos da y el que más (solo si hay al menos 3 niveles y no todos valen lo mismo)
  function extremos() {
    const n = typeof NIVELES === "undefined" ? [] : NIVELES;
    if (n.length < 3) return null;
    let min = n[0], max = n[0];
    n.forEach((x) => { if (pts(x.puntos) < pts(min.puntos)) min = x; if (pts(x.puntos) > pts(max.puntos)) max = x; });
    return pts(min.puntos) === pts(max.puntos) ? null : [min, max];
  }

  // Jugadores ordenados por puntos, con todo lo necesario para calcular sus logros
  function calcular() {
    const niveles = typeof NIVELES === "undefined" ? [] : NIVELES;
    const packs = typeof PACKS === "undefined" ? [] : PACKS;
    const mapa = new Map();

    niveles.forEach((nivel, i) => (nivel.leaderboard || []).forEach((r, k) => {
      const nombre = String(r.jugador || "").trim();
      if (!nombre) return;
      const clave = nombre.toLowerCase();
      if (!mapa.has(clave)) {
        mapa.set(clave, {
          nombre, puntosBase: 0, puntos: 0, bonusLogros: 0,
          completions: [], packs: [], primeros: 0, creados: 0, difs: new Set(), logros: []
        });
      }
      const j = mapa.get(clave);
      if (j.completions.some((c) => c.nivel === nivel)) return;
      j.completions.push({ nivel, puesto: i + 1, fecha: r.fecha || "", orden: k });
      j.puntosBase += pts(nivel.puntos);
      if (k === 0) j.primeros++;
      j.difs.add(nivel.dificultad);
    }));

    mapa.forEach((j) => {
      j.completions.sort((a, b) => pts(b.nivel.puntos) - pts(a.nivel.puntos) || a.puesto - b.puesto);
      j.hardest = j.completions[0];
      j.creados = niveles.filter((n) => String(n.creador || "").trim().toLowerCase() === j.nombre.toLowerCase()).length;
      const hechos = j.completions.map((c) => c.nivel.nombre);
      packs.forEach((p) => {
        if (p.niveles.length && p.niveles.every((n) => hechos.includes(n)) && packElegibleParaJugador(p, j)) {
          j.packs.push(p);
          j.puntosBase += pts(p.puntos);
        }
      });
      // El score base incluye los niveles y los packs, pero todavía no los logros.
      j.puntos = j.puntosBase;
    });

    // Las condiciones de puntos/leaderboard se calculan sobre el score base.
    // Así los propios premios no provocan nuevos desbloqueos ni bucles de puntuación.
    const rankingBase = [...mapa.values()].sort((a, b) =>
      b.puntosBase - a.puntosBase || b.completions.length - a.completions.length || a.nombre.localeCompare(b.nombre));
    let puestoBase = 1;
    rankingBase.forEach((j, i) => {
      if (i > 0 && j.puntosBase < rankingBase[i - 1].puntosBase) puestoBase = i + 1;
      j.puestoBase = puestoBase;
    });

    mapa.forEach((j) => {
      j.logros = logros().filter((l) => cumple(l, j));
      j.bonusLogros = j.logros.reduce((total, l) => total + Math.max(0, pts(l.recompensa)), 0);
      j.puntos = j.puntosBase + j.bonusLogros;
    });

    // La clasificación pública sí incluye los bonus de logros.
    const lista = [...mapa.values()].sort((a, b) =>
      b.puntos - a.puntos || b.completions.length - a.completions.length || a.nombre.localeCompare(b.nombre));
    let puesto = 1;
    lista.forEach((j, i) => {
      if (i > 0 && j.puntos < lista[i - 1].puntos) puesto = i + 1;
      j.puesto = puesto;
    });
    return lista;
  }

  // ¿Cumple el jugador este logro?
  function cumple(l, j) {
    switch (l.tipo) {
      case "puntos": return pts(j.puntosBase === undefined ? j.puntos : j.puntosBase) >= l.valor;
      case "completions": return j.completions.length >= l.valor;
      case "hardest": return ORDEN_DIF.indexOf(j.hardest.nivel.dificultad) >= ORDEN_DIF.indexOf(l.valor);
      case "packs": return j.packs.length >= l.valor;
      case "puesto": return j.completions.some((c) => c.puesto <= l.valor);
      case "primeros": return j.primeros >= l.valor;
      case "ranking": return (j.puestoBase || j.puesto) <= l.valor;
      case "creados": return j.creados >= l.valor;
      case "variedad": return j.difs.size >= l.valor;
      case "cuantos": return j.completions.filter((c) => ORDEN_DIF.indexOf(c.nivel.dificultad) >= ORDEN_DIF.indexOf(l.valor)).length >= l.cantidad;
      case "todosNiveles": return totalNiveles() >= 3 && j.completions.length === totalNiveles();
      case "todosPacks": return totalPacks() >= 1 && packsActivos().every((p) => j.packs.includes(p));
      case "todo": return totalNiveles() >= 3 && j.completions.length === totalNiveles() && totalPacks() >= 1 && packsActivos().every((p) => j.packs.includes(p));
      case "hardestPts": return pts(j.hardest.nivel.puntos) >= l.valor;
      case "podioNivel": return j.completions.some((c) => c.orden < l.valor);
      case "unico": return j.completions.some((c) => victores(c.nivel) === 1);
      case "escalera": { const e = extremos(); return !!e && e.every((n) => j.completions.some((c) => c.nivel === n)); }
      case "mismoDia": {
        const dias = {};
        j.completions.forEach((c) => { if (c.fecha) dias[c.fecha] = (dias[c.fecha] || 0) + 1; });
        return Object.values(dias).some((n) => n >= l.valor);
      }
      default: return false;
    }
  }

  const logrosDe = (j) => Array.isArray(j.logros) ? j.logros : logros().filter((l) => cumple(l, j));

  // La mejor insignia (el escalón más alto) de cada categoría
  function mejores(j) {
    const ganados = logrosDe(j);
    return categorias()
      .map((c) => ganados.filter((l) => l.categoria === c.id).sort((a, b) => a.nivel - b.nivel).pop())
      .filter(Boolean);
  }

  // Lo importante que es un logro: el peso de su categoría según lo alto que sea su escalón
  function importancia(l) {
    const cat = categorias().find((c) => c.id === l.categoria) || {};
    const maxNivel = Math.max(...logros().filter((x) => x.categoria === l.categoria).map((x) => x.nivel));
    return (cat.peso || 3) * (l.nivel / maxNivel);
  }

  // Todos los logros que tiene un jugador, del más importante al menos
  function porImportancia(j) {
    return logrosDe(j)
      .map((l, i) => ({ l, i, v: importancia(l) }))
      .sort((a, b) => b.v - a.v || b.l.nivel - a.l.nivel || a.i - b.i)
      .map((x) => x.l);
  }

  const quienTiene = (l, lista) => lista.filter((j) => Array.isArray(j.logros) ? j.logros.includes(l) : cumple(l, j));

  // Círculo con el emoji del logro; el color del aro depende del escalón
  function insignia(l, conTitulo) {
    const s = document.createElement("span");
    s.className = "logro";
    s.dataset.tier = l.anillo || l.nivel;
    s.textContent = l.icono;
    if (conTitulo !== false) s.title = `${l.nombre}: ${l.desc}`;
    return s;
  }

  // Explicación más detallada, generada a partir del tipo de logro (se puede sustituir con "detalle" en logros-datos.js)
  function explicacion(l) {
    if (l.detalle) return l.detalle;
    const v = l.valor;
    switch (l.tipo) {
      case "puntos": return `Alcanza ${fmt(v)} puntos base. Cuentan los puntos de los niveles que te has pasado y los bonus de los packs completos; no se cuentan los propios bonus de logros.`;
      case "completions": return `Completa ${v === 1 ? "al menos un nivel" : v + " niveles distintos"} de la lista. Cada nivel cuenta una sola vez, sin importar su dificultad ni su puesto.`;
      case "hardest": return `Tu Hardest Completion, que es el nivel que más puntos te da de todos los que te has pasado, tiene que ser de dificultad ${v}${v === "Extreme Demon" ? "" : " o superior"}. Cuanto más difícil sea el nivel, más alto llegas.`;
      case "packs": return `Completa ${v === 1 ? "un pack entero" : v + " packs enteros"}: hay que pasarse todos los niveles de cada pack. Además de este logro, cada pack completado te da su bonus de puntos.`;
      case "puesto": return `Pásate al menos un nivel que esté en el puesto ${v} de la lista o por encima${v === 1 ? " (el #1, el más difícil)" : ""}. Si los niveles cambian de puesto, el logro se recalcula.`;
      case "primeros": return `Sé el primero de la leaderboard en ${v === 1 ? "un nivel" : v + " niveles"}. El primer victor de un nivel es quien aparece arriba del todo en su leaderboard.`;
      case "ranking": return `Estar entre los ${v === 1 ? "primeros puestos (el 1º)" : v + " primeros puestos"} de la leaderboard general${v === 1 ? ", aunque sea empatado" : ""}. Cambia según evolucione la clasificación: se tiene mientras sigas ahí.`;
      case "creados": return `Que ${v === 1 ? "al menos un nivel" : v + " niveles"} de la lista figuren con tu nombre como creador. Los niveles propios también cuentan como niveles completados si te los has pasado.`;
      case "variedad": return `Pásate al menos un nivel de ${v} dificultades distintas, de Easy Demon a Extreme Demon. Una dificultad cuenta en cuanto te has pasado un nivel de ella.`;
      case "cuantos": return `Pásate ${l.cantidad} niveles distintos de dificultad ${v}${v === "Extreme Demon" ? "" : " o más difícil"}. Cuentan todos los que hayas completado de esa dificultad hacia arriba.`;
      case "todosNiveles": return "Pásate absolutamente todos los niveles de la lista (hace falta que haya al menos 3). Si se añade un nivel nuevo, tendrás que pasártelo también para conservarlo.";
      case "todosPacks": return "Completa todos los packs que estén disponibles, con todos sus niveles. Los packs caducados dejan de contar como pendientes para este logro."
      case "todo": return "Pásate todos los niveles de la lista y completa todos los packs disponibles. Es el logro más difícil de conservar: cualquier nivel o pack nuevo te obliga a ponerte al día."
      case "hardestPts": return `Que el nivel que más puntos te da, tu Hardest Completion, valga ${fmt(v)} puntos o más. Cuanto más difícil el nivel, más puntos da.`;
      case "podioNivel": return `Sé uno de los ${v} primeros de la leaderboard de algún nivel, es decir, de las primeras personas en pasárselo. Cuenta el orden en que aparecen en la leaderboard de ese nivel.`;
      case "unico": return "Sé la única persona de la leaderboard de algún nivel. Se pierde en cuanto otro jugador se lo pase, así que cuanto más difícil sea el nivel, más durará.";
      case "escalera": return "Pásate el nivel que menos puntos da de toda la lista y también el que más puntos da. Hace falta que haya al menos 3 niveles y que no valgan todos lo mismo.";
      case "mismoDia": return `Pásate ${v} niveles el mismo día. Se usa la fecha que figure en las leaderboards, así que solo cuentan las completions que tengan fecha.`;
      default: return l.desc;
    }
  }

  return { pts, calcular, cumple, logrosDe, mejores, porImportancia, importancia, quienTiene, insignia, explicacion };
})();

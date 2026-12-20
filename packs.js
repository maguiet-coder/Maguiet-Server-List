// Packs separados por temporada y eternos, con el evento actual destacado.
if (typeof NIVELES === "undefined" || !Array.isArray(NIVELES)) {
  const aviso = document.getElementById("list-empty");
  aviso.hidden = false;
  aviso.textContent = "No se han podido cargar los niveles. Revisa que niveles.js esté bien escrito (comas, comillas y llaves).";
  throw new Error("NIVELES no está definido");
}
const packsLista = typeof PACKS === "undefined" ? [] : PACKS;
const $pack = (id) => document.getElementById(id);
const fmtPuntos = (n) => (Number(n) || 0).toLocaleString("es-ES");
const fechaActual = (() => {
  const hoy = new Date();
  return hoy.getFullYear()+"-"+String(hoy.getMonth()+1).padStart(2,"0")+"-"+String(hoy.getDate()).padStart(2,"0");
})();
const fechaValida = (valor) => /^\d{4}-\d{2}-\d{2}$/.test(String(valor||""));
const caducado = (pack) => fechaValida(pack.fechaFin) && fechaActual > pack.fechaFin;
const fechaBonita = (fecha) => { if(!fechaValida(fecha))return ""; const [y,m,d]=fecha.split("-"); return d+"/"+m+"/"+y; };
const tipoPack = (pack) => pack.tipo === "temporada" ? "temporada" : "eterno";
const emojiPack = (pack) => String(pack.icono||"🎁").trim()||"🎁";
function crear(tag,cls,texto){const e=document.createElement(tag);if(cls)e.className=cls;if(texto!==undefined)e.textContent=texto;return e;}
function tarjetaPack(pack,opciones={}){
  const vencido=caducado(pack), temporada=tipoPack(pack)==="temporada";
  const article=crear("article","pack-card"+(vencido?" is-expired":"")+(opciones.destacado?" is-featured":""));
  const head=crear("div","pack-card-head"), identidad=crear("div","pack-identity");
  const icono=crear("span","pack-icon",emojiPack(pack));icono.setAttribute("aria-hidden","true");
  const tituloWrap=crear("div","pack-title-wrap");
  const eyebrow=crear("span","pack-eyebrow",opciones.destacado?"EVENTO ACTUAL":(temporada?(vencido?"EVENTO FINALIZADO":"PACK DE TEMPORADA"):"PACK ETERNO"));
  const titulo=crear("h3","pack-card-title",String(pack.nombre||"Pack sin nombre").trim());
  tituloWrap.append(eyebrow,titulo);identidad.append(icono,tituloWrap);
  const acciones=crear("div","pack-card-actions");
  const bonus=crear("span","pack-bonus"+(vencido?" is-closed":""),vencido?"Bonus cerrado · +"+fmtPuntos(pack.puntos)+" pts":"+"+fmtPuntos(pack.puntos)+" pts extra");
  const estadoTexto=temporada?(vencido?"Caducado el "+fechaBonita(pack.fechaFin):(fechaValida(pack.fechaFin)?"Disponible hasta "+fechaBonita(pack.fechaFin):"En curso")):"Sin caducidad";
  const estado=crear("span","pack-status-new"+(vencido?" is-expired":""),estadoTexto);
  acciones.append(bonus,estado);head.append(identidad,acciones);
  const lista=crear("ul","pack-levels-new");let suma=0;
  (Array.isArray(pack.niveles)?pack.niveles:[]).forEach(nombre=>{
    const indice=NIVELES.findIndex(n=>n.nombre===nombre),fila=crear("li","pack-level-row");
    const texto=crear("span","pack-level-name"),puntos=crear("span","pack-level-points");
    if(indice<0){texto.textContent=nombre+" (ya no está en la lista)";puntos.textContent="—";fila.classList.add("not-found");}
    else{const nivel=NIVELES[indice];suma+=Number(nivel.puntos)||0;texto.textContent="#"+(indice+1)+" "+nombre;puntos.textContent=fmtPuntos(nivel.puntos)+" pts";}
    fila.append(texto,puntos);lista.appendChild(fila);
  });
  const resumen=crear("p","pack-summary");
  if(vencido)resumen.textContent="Este evento terminó el "+fechaBonita(pack.fechaFin)+". Los bonus obtenidos antes de caducar se conservan; no se pueden conseguir nuevos bonus con completions posteriores.";
  else{resumen.textContent="Completa todos los niveles para recibir "+fmtPuntos(pack.puntos)+" puntos extra. Reparto de niveles: "+fmtPuntos(suma)+" pts + bonus del pack: "+fmtPuntos(pack.puntos)+" pts.";if(temporada&&fechaValida(pack.fechaFin))resumen.textContent+=" Último día disponible: "+fechaBonita(pack.fechaFin)+".";}
  article.append(head,lista,resumen);return article;
}
function renderSeccion(contenedor,lista,mensaje){
  contenedor.replaceChildren();if(!lista.length){contenedor.appendChild(crear("p","packs-empty",mensaje));return;}
  lista.forEach(p=>contenedor.appendChild(tarjetaPack(p)));
}
const temporada=packsLista.filter(p=>tipoPack(p)==="temporada"), eternos=packsLista.filter(p=>tipoPack(p)==="eterno");
const activos=temporada.filter(p=>!caducado(p)), expirados=temporada.filter(p=>caducado(p));
const evento=activos.find(p=>p.destacado)||activos[0]||null;
$pack("count-temporada").textContent=String(temporada.length);$pack("count-eternos").textContent=String(eternos.length);
$pack("list-empty").hidden=packsLista.length>0;
const destacado=$pack("pack-evento");
if(evento){destacado.hidden=false;destacado.appendChild(tarjetaPack(evento,{destacado:true}));}
renderSeccion($pack("packs-temporada-activos"),activos.filter(p=>p!==evento),evento?"El evento actual aparece destacado arriba. Aquí aparecerán otros packs temporales mientras estén en curso.":"No hay eventos de temporada activos ahora mismo.");
renderSeccion($pack("packs-temporada-caducados"),expirados,"Todavía no hay packs de temporada caducados.");
renderSeccion($pack("packs-eternos"),eternos,"Aún no se han añadido packs eternos.");
const tabs=[...document.querySelectorAll("[data-pack-tab]")];
function activarTab(tipo,moverFoco=false){
  const esTemporada=tipo==="temporada";
  tabs.forEach(tab=>{const activa=tab.dataset.packTab===tipo;tab.classList.toggle("is-active",activa);tab.setAttribute("aria-selected",String(activa));tab.tabIndex=activa?0:-1;if(activa&&moverFoco)tab.focus();});
  $pack("panel-temporada").hidden=!esTemporada;$pack("panel-eternos").hidden=esTemporada;
}
tabs.forEach((tab,indice)=>{
  tab.addEventListener("click",()=>activarTab(tab.dataset.packTab));
  tab.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();
    let next=indice;if(e.key==="ArrowRight")next=(indice+1)%tabs.length;if(e.key==="ArrowLeft")next=(indice-1+tabs.length)%tabs.length;if(e.key==="Home")next=0;if(e.key==="End")next=tabs.length-1;
    activarTab(tabs[next].dataset.packTab,true);
  });
});
activarTab("temporada");

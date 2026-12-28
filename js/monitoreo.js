/* Monitoreo de visitas y descargas con GoatCounter (sin cookies ni datos personales).
   Las visitas a cada página las cuenta solo el script de GoatCounter (count.js).
   Este archivo agrega los "eventos": cada clic en un PDF u otro archivo descargable.
   Si armar_sitio.py se ejecuta sin código de GoatCounter, este archivo no se carga.

   Nombres de los eventos en el tablero de GoatCounter:
     descarga/programa_conasife_2026.pdf    botón de descarga del programa
     descarga/memorias_conasife_2026.pdf    botón de descarga de las memorias
     ver-pdf/CONASIFE-2026-NNN              «Ver en el PDF» de un trabajo de las memorias
     descarga/mapa_upiip.pdf (o .png)       descarga del mapa de sedes
     agenda/ics                             descarga de «Mi agenda» (.ics)          */
(function () {
  "use strict";

  var DESCARGABLE = /\.(pdf|png|svg|ics|zip|pptx|odp|docx)$/i;

  function cuenta(nombre, titulo) {
    var gc = window.goatcounter;
    if (!gc || typeof gc.count !== "function") return;   // bloqueado o aún sin cargar
    try { gc.count({ path: nombre, title: titulo || nombre, event: true }); } catch (e) { /* nada */ }
  }

  function archivoDe(href) {
    var limpio = href.split("#")[0].split("?")[0];
    return decodeURIComponent(limpio.substring(limpio.lastIndexOf("/") + 1));
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target;
    if (!el || !el.closest) return;

    if (el.closest("#b-ics")) { cuenta("agenda/ics", "Descarga de Mi agenda (.ics)"); return; }

    var a = el.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (/^(mailto:|blob:|javascript:)/i.test(href)) return;
    var archivo = archivoDe(href);
    if (!DESCARGABLE.test(archivo)) return;

    var trabajo = a.closest(".trabajo");
    if (trabajo && trabajo.id && href.indexOf("#page=") >= 0) {
      cuenta("ver-pdf/" + trabajo.id, "Ver en el PDF: " + trabajo.id);
    } else {
      cuenta("descarga/" + archivo, "Descarga: " + archivo);
    }
  }, true);
})();

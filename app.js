// Angie Daniela Cardenas Amaya — interacciones básicas (todo ocurre en el navegador, no se envía información)
(function () {
  // Menú móvil
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
  }

  // Año actual
  document.querySelectorAll('[data-anio]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Aparición al hacer scroll
  var items = document.querySelectorAll('.aparece');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (i) { obs.observe(i); });
  } else {
    items.forEach(function (i) { i.classList.add('visible'); });
  }

  // Calculadora de vigencia
  var form = document.getElementById('form-vigencia');
  if (form) {
    var fecha = document.getElementById('fecha-inicio');
    var hoy = new Date();
    fecha.value = hoy.toISOString().slice(0, 10);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var salida = document.getElementById('resultado-vigencia');
      var dias = parseInt(document.getElementById('dias-vigencia').value, 10);
      if (!fecha.value || isNaN(dias) || dias < 1 || dias > 365) {
        salida.innerHTML = 'Escribe una fecha válida y un número de días entre 1 y 365.';
        return;
      }
      var partes = fecha.value.split('-');
      var inicio = new Date(+partes[0], +partes[1] - 1, +partes[2]);
      var fin = new Date(inicio);
      fin.setDate(fin.getDate() + dias);
      var aviso = new Date(fin);
      aviso.setDate(aviso.getDate() - 2);
      var fmt = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
      salida.innerHTML =
        '<small>Fecha estimada (cálculo local, no oficial)</small><strong>' + fin.toLocaleDateString('es-CO', fmt) + '</strong>' +
        '<small style="margin-top:8px">Sugerencia: programa un recordatorio para el ' + aviso.toLocaleDateString('es-CO', { day: 'numeric', month: 'long' }) + ' y confirma la fecha real con tu operador.</small>';
    });
  }

  // Lista de verificación
  var checks = document.querySelectorAll('.checklist input');
  var txt = document.getElementById('avance-texto');
  var barra = document.getElementById('avance-barra');
  function actualizar() {
    var total = checks.length, hechos = 0;
    checks.forEach(function (c) { if (c.checked) hechos++; });
    if (txt) txt.textContent = hechos + ' de ' + total + ' conceptos';
    if (barra) barra.style.width = (total ? (hechos / total) * 100 : 0) + '%';
  }
  checks.forEach(function (c) { c.addEventListener('change', actualizar); });
  actualizar();
})();

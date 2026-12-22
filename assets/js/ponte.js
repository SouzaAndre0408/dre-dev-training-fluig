/* Aberto direto pelo index.html: se o ABRIR-TRAINING estiver ligado (ou foi ele que chamou),
   leva o progresso deste navegador para lá, onde ele é gravado em arquivo. */
(function () {
  if (location.protocol !== 'file:') return;
  function ir(porta) {
    var dados = null;
    try { dados = localStorage.getItem('fluigAcademy'); } catch (e) {}
    location.replace('http://localhost:' + porta + '/' + (dados ? '#trazer=' + encodeURIComponent(dados) : ''));
  }
  var chamado = /^#ir=(87\d\d)$/.exec(location.hash);
  if (chamado) { ir(chamado[1]); return; }
  (function procurar(porta) {
    if (porta > 8781) return;
    var s = document.createElement('script');
    s.src = 'http://localhost:' + porta + '/__dredev/ola.js';
    s.onload = function () { ir(porta); };
    s.onerror = function () { procurar(porta + 1); };
    document.head.appendChild(s);
  })(8777);
})();

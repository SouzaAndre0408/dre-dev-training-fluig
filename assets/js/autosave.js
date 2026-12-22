/* Salvamento sem cliques. O navegador sempre guarda o estado; aberto pelo ABRIR-TRAINING,
   cada mudança também vai para meu-progresso/progresso.js e para uma cópia no computador. */
(function () {
  var A = FA.autosave = {};
  var S = FA.store;
  var local = location.protocol === 'http:' && location.hostname === 'localhost';
  /* publicado em um site (GitHub Pages, por exemplo): o progresso fica no navegador de quem acessa */
  var web = /^https?:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var sending = false, again = false, ok = local;

  var lastAt = null, shown = '', since = 0, announce = false, wasErr = false;
  var hora = function (d) { return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };
  /* só estes marcos mostram aviso; rolagem, tempo de estudo e digitação gravam em silêncio */
  function marcos() {
    var s = S.state;
    return JSON.stringify([Object.keys(s.done), s.quiz && Object.keys(s.quiz).map(function (k) { return [k, s.quiz[k].tries]; }),
      Object.keys(s.challenge), s.notes.length, Object.keys(s.favs), Object.keys(s.projects).filter(function (k) { return s.projects[k].done; }),
      Object.keys(s.exams).map(function (k) { return [k, s.exams[k].date]; })]);
  }

  function send(closing) {
    if (!local) return;
    if (sending && !closing) { again = true; return; }
    sending = true;
    var body = JSON.stringify(S.state, null, 2), m = marcos();
    if (!closing && m !== shown) { shown = m; announce = true; since = Date.now(); card('saving'); }
    fetch('__dredev/save', { method: 'POST', headers: { 'X-DreDev': '1' }, body: body, keepalive: !!closing && body.length < 30000 })
      .then(function (r) {
        /* o arquivo tem progresso mais novo (outra janela): recarrega para trazer, sem sobrescrever */
        if (r.status === 409 && !sessionStorage.getItem('recarregou')) { sessionStorage.setItem('recarregou', '1'); location.reload(); return; }
        if (r.ok) sessionStorage.removeItem('recarregou');
        done(r.ok || r.status === 409);
      }, function () { done(false); });
  }
  /* só chega aqui depois que o servidor respondeu: "gravado" significa que o arquivo foi escrito */
  function done(good) {
    sending = false; ok = good;
    if (good) lastAt = new Date();
    if (good && again) { again = false; send(); return; }
    again = false;
    if (!good) { wasErr = true; card('err'); }
    else if (announce || wasErr) { announce = false; wasErr = false; setTimeout(function () { card('ok'); }, Math.max(0, 600 - (Date.now() - since))); }
  }

  /* a situação da gravação aparece dentro do mesmo cartão dos avisos */
  function card(kind) { FA.notify.saved(kind, kind === 'ok' ? hora(lastAt) : ''); }

  function label() {
    if (web) return '✓ Salvo neste navegador';
    if (!local) return '⚠️ Não está gravando na pasta';
    if (!ok) return '⚠️ Gravação parada';
    return lastAt ? '✓ Última gravação às ' + hora(lastAt) : '✓ Gravação ligada';
  }
  A.card = function () {
    return '<section class="card"><h2>Seu progresso se salva sozinho</h2>' + (local
      ? '<p>Não precisa fazer nada. Cada mudança é gravada em <code>meu-progresso/progresso.js</code>, com uma cópia de segurança no computador. Pode fechar quando quiser.</p>'
      : web ? '<p>Não há cadastro nem banco de dados: o progresso fica salvo <strong>só neste navegador</strong>. Para levar a outro aparelho, ou antes de limpar os dados do navegador, use <strong>Exportar backup</strong>.</p>'
      : '<p>O progresso está sendo salvo neste navegador. Para gravar também em arquivo, sem nenhum clique extra, abra o projeto pelo <code>ABRIR-TRAINING</code>, na pasta do projeto.</p>') +
      '<p class="callout">' + FA.esc(label()) + '</p></section>';
  };
  A.notice = function () {
    if (web) return Object.keys(S.state.done).length ? '' : '<div class="callout save-notice"><span>Sem cadastro e sem banco de dados: o seu progresso fica salvo só neste navegador. Em <a href="#/config">Configurações</a> dá para exportar um backup.</span></div>';
    return local ? '' : '<div class="callout warn save-notice"><span>Você abriu pelo <code>index.html</code>: o progresso fica só no navegador. Feche e abra pelo <strong>ABRIR-TRAINING.cmd</strong>, que leva junto o que você já fez.</span></div>';
  };

  A.start = function () {
    if (!local) return;
    shown = marcos();
    S.onsave = function () { send(); };
    window.addEventListener('pagehide', function () { send(true); });
    send();
    /* mantém o servidor ligado; se ele cair, tenta de novo a cada 10 s e grava assim que voltar */
    var passo = 0;
    setInterval(function () {
      if (ok && ++passo % 6) return;
      fetch('__dredev/ping').then(function (r) {
        if (!ok && r.ok) { announce = true; send(); }
      }, function () { if (ok) { ok = false; card('err'); } });
    }, 10000);
  };
})();

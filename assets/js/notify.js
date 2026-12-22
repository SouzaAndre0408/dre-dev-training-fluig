/* Um só cartão de aviso, no canto direito: mensagem, XP ganho e a situação da gravação. */
(function () {
  var N = FA.notify = {};
  var msg = null, save = null, timer = null;
  var ICONE = { ok: FA.icon('check'), err: '!', save: FA.icon('save') };

  function paint() {
    var box = document.getElementById('toasts');
    if (!box) return;
    var el = document.getElementById('notice');
    if (!msg && !save) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'notice'; box.appendChild(el); }
    var m = msg || (save.kind === 'err'
      ? { kind: 'err', title: 'Não consegui gravar na pasta', text: 'Dê dois cliques no ABRIR-TRAINING de novo. Nada se perde.' }
      : { kind: 'save', title: save.kind === 'ok' ? 'Progresso gravado' : 'Salvando seu progresso', text: '' });
    var kind = save && save.kind === 'err' ? 'err' : (m.kind || 'ok');
    el.className = 'toast notice ' + kind;
    el.innerHTML = '<span class="notice-ico" aria-hidden="true">' + (m.icon || ICONE[kind] || ICONE.ok) + '</span>' +
      '<div class="notice-body"><p class="notice-title">' + FA.esc(m.title) + (m.xp ? '<b class="notice-xp">+' + m.xp + ' XP</b>' : '') + '</p>' +
      (m.text ? '<p class="notice-text">' + FA.esc(m.text) + '</p>' : '') +
      (save && save.kind !== 'err' ? '<p class="notice-save ' + save.kind + '">' + (save.kind === 'saving' ? '<span class="spin" aria-hidden="true"></span> Salvando…' : '✓ Gravado na pasta às ' + save.time) + '</p>' : '') + '</div>';
  }
  function hideLater(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () { msg = null; save = null; paint(); }, ms);
  }
  N.show = function (o) { msg = o; if (save && save.kind === 'err') save = null; paint(); hideLater(o.kind === 'err' ? 7000 : 4500); };
  N.saved = function (kind, time) { save = { kind: kind, time: time }; paint(); hideLater(kind === 'err' ? 9000 : kind === 'ok' ? 3500 : 8000); };
  FA.toast = function (text, type) { N.show({ kind: type === 'err' ? 'err' : 'ok', title: text }); };
})();

/* Núcleo: registro de conteúdo, utilitários, realce de sintaxe e diagramas. */
(function () {
  var ja = window.FA || {};
  var FA = window.FA = {
    themes: ja.themes, themeCss: ja.themeCss, theme: ja.theme, themeOf: ja.themeOf, applyTheme: ja.applyTheme, reduced: ja.reduced,
    levels: [
      { id: 'junior', nome: 'Junior', lema: 'Fundamentos e primeiras implementações', icon: '🌱' },
      { id: 'pleno', nome: 'Pleno', lema: 'Desenvolvimento com autonomia', icon: '🚀' },
      { id: 'senior', nome: 'Sênior', lema: 'Arquitetura e maturidade técnica', icon: '🧭' }
    ],
    modules: [], lessons: [], projects: [], links: {}, codes: [], research: []
  };

  FA.module = function (m) { FA.modules.push(m); };
  FA.lesson = function (l) {
    var m = FA.modules.filter(function (x) { return x.id === l.mod; })[0];
    l.level = m.level;
    l.quiz = l.quiz || [];
    l.quiz.forEach(function (q, i) { q.id = l.id + '.' + i; q.mod = l.mod; });
    FA.lessons.push(l);
  };
  FA.byId = function (list, id) { return list.filter(function (x) { return x.id === id; })[0]; };

  FA.esc = function (s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  FA.plain = function (html) {
    var d = document.createElement('div'); d.innerHTML = String(html || ''); return d.textContent.replace(/\s+/g, ' ');
  };

  /* ---------- realce de sintaxe (sem bibliotecas) ---------- */
  var KW = 'var|let|const|function|return|if|else|for|while|switch|case|break|continue|new|try|catch|finally|throw|typeof|instanceof|in|of|null|true|false|undefined|this';
  var SQLKW = 'SELECT|FROM|WHERE|AND|OR|ORDER|BY|INNER|LEFT|JOIN|ON|INSERT|UPDATE|DELETE|INTO|VALUES|SET|AS|LIKE|GROUP';
  var RULES = {
    js: [['com', /\/\*[\s\S]*?\*\/|\/\/[^\n]*/], ['str', /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/],
      ['kw', new RegExp('\\b(?:' + KW + ')\\b')], ['api', /\b(?:hAPI|form|DatasetFactory|DatasetBuilder|ConstraintType|FLUIGC|WCMAPI|SuperWidget|ServiceManager|fluigAPI|docAPI|getValue|log)\b/],
      ['num', /\b\d+(?:\.\d+)?\b/], ['fn', /\b[A-Za-z_$][\w$]*(?=\s*\()/]],
    html: [['com', /<!--[\s\S]*?-->/], ['str', /"[^"\n]*"|'[^'\n]*'/], ['kw', /<\/?[A-Za-z][\w-]*|\/?>/], ['api', /\b(?:data-[\w-]+|name|id|class|type|tablename)(?==)/]],
    css: [['com', /\/\*[\s\S]*?\*\//], ['str', /"[^"\n]*"|'[^'\n]*'/], ['api', /[\w-]+(?=\s*:)/], ['num', /#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%)?/], ['kw', /[.#]?[A-Za-z][\w-]*(?=[^{}\n]*\{)/]],
    sql: [['com', /--[^\n]*/], ['str', /'[^'\n]*'/], ['kw', new RegExp('\\b(?:' + SQLKW + ')\\b', 'i')], ['num', /\b\d+\b/]],
    txt: []
  };
  FA.highlight = function (code, lang) {
    var rules = RULES[lang] || RULES.js;
    if (!rules.length) return FA.esc(code);
    var re = new RegExp(rules.map(function (r) { return '(' + r[1].source + ')'; }).join('|'), 'g' + (lang === 'sql' ? 'i' : ''));
    var out = '', last = 0, m;
    while ((m = re.exec(code))) {
      for (var i = 1; i < m.length; i++) {
        if (m[i] !== undefined) {
          out += FA.esc(code.slice(last, m.index)) + '<span class="t-' + rules[i - 1][0] + '">' + FA.esc(m[0]) + '</span>';
          last = re.lastIndex; break;
        }
      }
      if (m[0] === '') re.lastIndex++;
    }
    return out + FA.esc(code.slice(last));
  };

  /* bloco de código com botão copiar; o texto original é lido do próprio <code> */
  FA.codeBlock = function (code, lang, title) {
    return '<div class="code"><div class="code-head"><span>' + FA.esc(title || lang) + '</span><button type="button" class="copy" data-action="copy">Copiar</button></div>' +
      '<pre tabindex="0"><code>' + FA.highlight(String(code).replace(/^\n+|\s+$/g, ''), lang) + '</code></pre></div>';
  };

  /* ---------- diagramas didáticos (HTML+CSS, seguem o tema) ---------- */
  function fig(body, caption, kind) {
    return '<figure class="diagram">' + body + '<figcaption><span class="tag tag-ilu">' + (kind || 'Ilustração didática') + '</span> ' + caption + '</figcaption></figure>';
  }
  var D = FA.D = {};
  /* passos em sequência: ['texto' | ['titulo','detalhe','destaque']] */
  D.flow = function (steps, caption) {
    return fig('<ol class="flow">' + steps.map(function (s) {
      if (typeof s === 'string') s = [s];
      return '<li class="' + (s[2] || '') + '"><strong>' + s[0] + '</strong>' + (s[1] ? '<small>' + s[1] + '</small>' : '') + '</li>';
    }).join('') + '</ol>', caption);
  };
  /* colunas lado a lado: [['Título',['item','item'],'classe']] */
  D.cols = function (cols, caption) {
    return fig('<div class="dcols">' + cols.map(function (c) {
      return '<div class="dcol ' + (c[2] || '') + '"><h4>' + c[0] + '</h4><ul>' + c[1].map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>', caption);
  };
  D.table = function (head, rows, caption) {
    return fig(FA.table(head, rows), caption);
  };
  FA.table = function (head, rows) {
    return '<div class="table-wrap" tabindex="0"><table><thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  };
  D.tree = function (text, caption) { return fig('<pre class="tree" tabindex="0">' + FA.esc(text) + '</pre>', caption); };
  /* maquete de formulário: [['Rótulo','valor','nota numerada']] */
  D.form = function (title, fields, caption) {
    var n = 0;
    return fig('<div class="mock"><div class="mock-bar"><i></i><i></i><i></i><span>' + title + '</span></div><div class="mock-body">' + fields.map(function (f) {
      return '<div class="mock-field"><label>' + f[0] + (f[2] ? ' <b class="pin">' + (++n) + '</b>' : '') + '</label><div>' + (f[1] || '&nbsp;') + '</div></div>';
    }).join('') + '</div></div>' + (n ? '<ol class="pins">' + fields.filter(function (f) { return f[2]; }).map(function (f) { return '<li>' + f[2] + '</li>'; }).join('') + '</ol>' : ''), caption);
  };
  D.video = function (nome, titulo, caption) {
    var base = 'assets/videos/' + nome;
    return '<figure class="diagram shot"><video controls playsinline preload="none" poster="' + base + '.png" src="' + base + '.mp4" aria-label="' + FA.esc(titulo) + '" style="width:100%;height:auto;aspect-ratio:16/9;border-radius:12px"></video><figcaption><span class="tag tag-real">Gravado no Eclipse</span> ' + caption + '</figcaption></figure>';
  };
  D.shot = function (src, alt, caption) {
    return '<figure class="diagram shot"><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="' + FA.esc(alt) + '" loading="lazy"></a><figcaption><span class="tag tag-real">Captura real</span> ' + caption + '</figcaption></figure>';
  };
})();

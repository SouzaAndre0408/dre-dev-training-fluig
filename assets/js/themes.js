/* Temas. Esta tabela é a única fonte de cores: dela saem as variáveis CSS e as prévias.
   Para criar um tema, copie um bloco e troque os valores. */
(function (root) {
  var FA = root.FA = root.FA || {};
  var ESCURO = { warn: '#fbbf24', err: '#ff9a9a', tok: ['#8b95b4', '#86efac', '#93c5fd', '#67e8f9', '#fcd34d', '#d8b4fe'] };
  var CLARO = { warn: '#8a3a0c', err: '#a81414', tok: ['#4f5d73', '#105c2e', '#1b48c4', '#0a536b', '#7c4200', '#7321cb'] };
  /* fundo, lateral, cartão, elevado: superfícies · primaria, secundaria, destaque, destaque2: cores de efeito
     link, acento, acento2, sucesso: versões legíveis como texto · botao/sobre: degradê do botão e a cor do texto nele
     niveis: cor de Junior, Pleno e Sênior · grad: degradê principal (decorativo) · barra: barras de progresso */
  var T = FA.themes = [
    { id: 'nova', nome: 'DRE.dev Next', desc: 'Roxo elétrico, azul intenso e ciano', base: 'dark', raio: 18, textura: 'grade',
      fundo: '#090617', lateral: '#100B24', cartao: '#17102F', elevado: '#211543', borda: '#372a63', texto: '#F8F7FF', suave: '#b0a9cc',
      primaria: '#8B5CF6', secundaria: '#3B82F6', destaque: '#22D3EE', destaque2: '#A855F7', link: '#c4b5fd', acento: '#22D3EE', acento2: '#f472b6', sucesso: '#34D399',
      botao: ['#7c3aed', '#2563eb', '#0e7490'], niveis: ['#34D399', '#38BDF8', '#F472B6'], sobre: '#ffffff', grad: ['#8B5CF6', '#3B82F6', '#22D3EE'], barra: ['#8B5CF6', '#22D3EE'] },
    { id: 'oceano', nome: 'Oceano Profundo', desc: 'Azul royal, azul elétrico e turquesa', base: 'dark', raio: 16, textura: 'ondas',
      fundo: '#06111F', lateral: '#0A1B30', cartao: '#102944', elevado: '#173957', borda: '#25547f', texto: '#F0F9FF', suave: '#b3cde6',
      primaria: '#0EA5E9', secundaria: '#2563EB', destaque: '#2DD4BF', destaque2: '#67E8F9', link: '#8adbff', acento: '#2DD4BF', acento2: '#67E8F9', sucesso: '#34D399',
      botao: ['#1d4ed8', '#2563eb', '#0f766e'], niveis: ['#2DD4BF', '#8ab8ff', '#d0afff'], sobre: '#ffffff', grad: ['#1d4ed8', '#0EA5E9', '#2DD4BF'], barra: ['#0EA5E9', '#2DD4BF'] },
    { id: 'claro', nome: 'Manhã Clara', desc: 'Amarelo solar, azul intenso e ciano', base: 'light', raio: 18, textura: 'sol',
      fundo: '#F4F8FF', lateral: '#E9F0FC', cartao: '#FFFFFF', elevado: '#EAF1FF', borda: '#c6d6f2', texto: '#17233D', suave: '#46546f',
      primaria: '#F59E0B', secundaria: '#2563EB', destaque: '#06B6D4', destaque2: '#FBBF24', link: '#1a47c4', acento: '#0b6379', acento2: '#1d4ed8', sucesso: '#046c4e',
      botao: ['#fcd34d', '#fbbf24', '#f59e0b'], niveis: ['#0b6379', '#1d4ed8', '#924500'], sobre: '#17233D', grad: ['#d99a06', '#facc15', '#2563EB'], barra: ['#F59E0B', '#2563EB'] },
    { id: 'gamer', nome: 'Arena Gamer', desc: 'Roxo neon, verde luminoso e rosa', base: 'dark', raio: 12, textura: 'pontos',
      fundo: '#0B0718', lateral: '#130B25', cartao: '#170D2B', elevado: '#24113D', borda: '#4a2579', texto: '#FAF5FF', suave: '#bfaedc',
      primaria: '#A855F7', secundaria: '#7C3AED', destaque: '#39FF88', destaque2: '#EC4899', link: '#d6adff', acento: '#39FF88', acento2: '#f77fbe', sucesso: '#39FF88',
      botao: ['#6d28d9', '#7c3aed', '#9333ea'], niveis: ['#39FF88', '#38d9ff', '#ff7abd'], sobre: '#ffffff', grad: ['#7C3AED', '#A855F7', '#c084fc'], barra: ['#22c55e', '#39FF88'] },
    { id: 'calmo', nome: 'Brisa Calma', desc: 'Esmeralda, turquesa e verde-limão', base: 'light', raio: 20, textura: 'ondas',
      fundo: '#F0FAF7', lateral: '#E4F4EE', cartao: '#FFFFFF', elevado: '#E2F5ED', borda: '#b5e0d1', texto: '#17352E', suave: '#3d5e56',
      primaria: '#0F9D80', secundaria: '#0D9488', destaque: '#A3E635', destaque2: '#2563EB', link: '#0a6352', acento: '#0a6352', acento2: '#1d4ed8', sucesso: '#046c4e',
      botao: ['#047857', '#0f766e', '#0e7263'], niveis: ['#046c4e', '#1d4ed8', '#86198f'], sobre: '#ffffff', grad: ['#0F9D80', '#14b8a6', '#5eead4'], barra: ['#0F9D80', '#84cc16'] },
    { id: 'sakura', nome: 'Sakura', desc: 'Rosa intenso, magenta e violeta', base: 'light', raio: 24, textura: 'petalas',
      fundo: '#FFF3F8', lateral: '#FCE7F0', cartao: '#FFFFFF', elevado: '#FBE2EE', borda: '#f4bdd8', texto: '#42152C', suave: '#73405a',
      primaria: '#E11D74', secundaria: '#A21CAF', destaque: '#FB7185', destaque2: '#8B5CF6', link: '#a30d52', acento: '#8f179c', acento2: '#6d28d9', sucesso: '#046c4e',
      botao: ['#c4165f', '#a21caf', '#7c3aed'], niveis: ['#b80f57', '#6d28d9', '#9a3c00'], sobre: '#ffffff', grad: ['#E11D74', '#A21CAF', '#8B5CF6'], barra: ['#E11D74', '#8B5CF6'] },
    { id: 'ametista', nome: 'Lavanda', desc: 'Lilás, violeta, roxo intenso e ciano', base: 'light', raio: 20, textura: 'petalas',
      fundo: '#F7F3FF', lateral: '#EEE7FC', cartao: '#FFFFFF', elevado: '#EDE5FF', borda: '#d3c2fa', texto: '#281744', suave: '#554577',
      primaria: '#7C3AED', secundaria: '#A855F7', destaque: '#06B6D4', destaque2: '#EC4899', link: '#5b21b6', acento: '#0b6379', acento2: '#a81e66', sucesso: '#046c4e',
      botao: ['#7c3aed', '#6d28d9', '#8b2ad1'], niveis: ['#5b21b6', '#0b6379', '#a81e66'], sobre: '#ffffff', grad: ['#b794f6', '#8B5CF6', '#7C3AED'], barra: ['#A855F7', '#06B6D4'] },
    { id: 'carbono', nome: 'Carbono & Âmbar', desc: 'Grafite, âmbar e laranja intenso', base: 'dark', raio: 10, textura: 'riscas',
      fundo: '#111316', lateral: '#181A20', cartao: '#1C2027', elevado: '#292D36', borda: '#414755', texto: '#FFF7ED', suave: '#c3bbb0',
      primaria: '#F59E0B', secundaria: '#F97316', destaque: '#FBBF24', destaque2: '#FB7185', link: '#fcc75f', acento: '#FBBF24', acento2: '#ff96a6', sucesso: '#34D399',
      botao: ['#fbbf24', '#f59e0b', '#f97316'], niveis: ['#FBBF24', '#5cc8fa', '#ff96a6'], sobre: '#1a1000', grad: ['#FBBF24', '#F59E0B', '#F97316'], barra: ['#FBBF24', '#F97316'] },
    { id: 'cafe', nome: 'Café & Papel', desc: 'Papel, caramelo, cobre e dourado', base: 'light', raio: 12, textura: 'pontos',
      fundo: '#F8F1E7', lateral: '#EFE3D2', cartao: '#FFFCF6', elevado: '#F3E6D5', borda: '#ddc59f', texto: '#352519', suave: '#634c39',
      primaria: '#9A5B2E', secundaria: '#C07836', destaque: '#D6A84F', destaque2: '#C65D28', link: '#7a4019', acento: '#7a4019', acento2: '#9c3d10', sucesso: '#046c4e',
      botao: ['#85491f', '#9A5B2E', '#a44f18'], niveis: ['#47631a', '#8f4510', '#7b2d4e'], sobre: '#ffffff', grad: ['#C07836', '#B4653A', '#D6A84F'], barra: ['#C07836', '#D6A84F'] }
  ];
  var TEXTURAS = {
    grade: ['linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', '34px 34px'],
    ondas: ['repeating-radial-gradient(circle at 100% 120%, transparent 0 22px, var(--border) 22px 23px)', '100% 100%'],
    sol: ['repeating-conic-gradient(from 0deg at 100% 0%, color-mix(in srgb, var(--highlight-2) 45%, transparent) 0 6deg, transparent 6deg 14deg)', '100% 100%'],
    pontos: ['radial-gradient(var(--border) 1.6px, transparent 1.7px)', '18px 18px'],
    petalas: ['radial-gradient(circle, color-mix(in srgb, var(--highlight) 40%, transparent) 0 5px, transparent 6px), radial-gradient(circle, color-mix(in srgb, var(--highlight-2) 30%, transparent) 0 3px, transparent 4px)', '64px 64px, 40px 40px'],
    riscas: ['repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 12px)', '100% 100%']
  };
  var grau = function (c) { return 'linear-gradient(135deg, ' + c.join(', ') + ')'; };
  function variaveis(t) {
    var b = t.base === 'dark' ? ESCURO : CLARO, escuro = t.base === 'dark';
    var v = {
      'background': t.fundo, 'sidebar-background': t.lateral, 'surface': t.cartao, 'surface-elevated': t.elevado, 'border': t.borda,
      'text-primary': t.texto, 'text-secondary': t.suave,
      'primary': t.primaria, 'primary-hover': 'color-mix(in srgb, ' + t.primaria + ' 82%, ' + (escuro ? '#fff' : '#000') + ')', 'secondary': t.secundaria,
      'accent': t.acento, 'accent-2': t.acento2, 'highlight': t.destaque, 'highlight-2': t.destaque2, 'link': t.link,
      'success': t.sucesso, 'lv-junior': t.niveis[0], 'lv-pleno': t.niveis[1], 'lv-senior': t.niveis[2], 'warning': b.warn, 'danger': b.err,
      'gradient-primary': grau(t.grad), 'gradient-button': grau(t.botao), 'on-primary': t.sobre,
      'gradient-progress': 'linear-gradient(90deg, ' + t.barra.join(', ') + ')', 'progress-1': t.barra[0], 'progress-2': t.barra[1],
      'grad-1': t.grad[0], 'grad-2': t.grad[1], 'grad-3': t.grad[2],
      'shadow': escuro ? '0 1px 2px rgba(0,0,0,.35), 0 10px 24px -16px rgba(0,0,0,.7)'
        : '0 1px 2px color-mix(in srgb, ' + t.texto + ' 8%, transparent), 0 10px 24px -18px color-mix(in srgb, ' + t.texto + ' 35%, transparent)',
      'glow': '0 0 16px -6px ' + t.primaria,
      'radius': t.raio + 'px', 'pattern': TEXTURAS[t.textura][0], 'pattern-size': TEXTURAS[t.textura][1],
      /* nomes usados pelo restante do CSS */
      'bg': 'var(--background)', 'surface-2': 'var(--surface-elevated)', 'text': 'var(--text-primary)', 'muted': 'var(--text-secondary)',
      'ok': 'var(--success)', 'warn': 'var(--warning)', 'err': 'var(--danger)',
      'primary-btn': t.botao[1], 'g1': t.botao[0], 'g2': t.botao[1], 'g3': t.botao[2],
      'code-bg': escuro ? 'color-mix(in srgb, ' + t.fundo + ' 80%, #000)' : 'color-mix(in srgb, ' + t.cartao + ' 92%, ' + t.primaria + ')', 'code-text': t.texto,
      't-com': b.tok[0], 't-str': b.tok[1], 't-kw': b.tok[2], 't-api': b.tok[3], 't-num': b.tok[4], 't-fn': b.tok[5]
    };
    return 'color-scheme:' + t.base + ';' + Object.keys(v).map(function (k) { return '--' + k + ':' + v[k]; }).join(';');
  }
  FA.themeCss = function () {
    return T.map(function (t) { return '[data-skin="' + t.id + '"]{' + variaveis(t) + '}'; }).join('\n');
  };
  FA.theme = function (id) { return T.filter(function (t) { return t.id === id; })[0]; };
  /* escolha salva; tema que deixou de existir volta ao padrão */
  FA.themeOf = function (prefs) {
    prefs = prefs || {};
    var claro = prefs.theme ? prefs.theme === 'light' : !!(root.matchMedia && matchMedia('(prefers-color-scheme: light)').matches);
    return FA.theme(prefs.skin) || FA.theme(claro ? 'claro' : 'nova');
  };
  FA.applyTheme = function (prefs) {
    var t = FA.themeOf(prefs);
    document.documentElement.setAttribute('data-theme', t.base);
    document.documentElement.setAttribute('data-skin', t.id);
    document.documentElement.setAttribute('data-motion', prefs && prefs.motion === 'on' ? 'on' : 'sistema');
  };
  /* reduzir movimento: vale o sistema, a não ser que a pessoa tenha ligado as animações no app */
  FA.reduced = function () {
    return document.documentElement.getAttribute('data-motion') !== 'on' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  if (root.document) {
    var style = document.createElement('style');
    style.textContent = FA.themeCss();
    document.head.appendChild(style);
  }
})(typeof window !== 'undefined' ? window : globalThis);

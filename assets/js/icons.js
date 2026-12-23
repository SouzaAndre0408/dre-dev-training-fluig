/* Ícones de linha da interface (24x24, traço único, acompanham a cor do texto). Sem dependências. */
(function () {
  var P = {
    repeat: '<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13"/><path d="M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    list: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>',
    sprout: '<path d="M12 21v-8"/><path d="M12 13C12 8 8 6 4 6c0 5 3 7 8 7z"/><path d="M12 11c0-5 4-7 8-7 0 5-3 7-8 7z"/>',
    rocket: '<path d="M12 15l-3-3c1-5 5-8.500 11-9 -.500 6-4 10-9 11z"/><path d="M9 12H5l3-4h3M12 15v4l4-3v-3"/><path d="M6 16c-2 .500-2.500 3-2.500 4.500C5 20.500 7.500 20 8 18"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
    puzzle: '<path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    bug: '<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M9 8a3 3 0 0 1 6 0M12 12v7M8 13H4M20 13h-4M8 17l-3 2M16 17l3 2M8 10L5 8M16 10l3-2"/>',
    wrench: '<path d="M14.500 6.500a4 4 0 0 0 5 5l-8.500 8.500a2.100 2.100 0 0 1-3-3l8.500-8.500"/><path d="M19.500 11.500a4 4 0 0 0 0-5l-2.500 2.500-2-2 2.500-2.500a4 4 0 0 0-3 0"/>',
    code: '<path d="M9 8l-5 4 5 4M15 8l5 4-5 4"/>',
    book: '<path d="M12 6c-2-1.500-5-2-9-1.500V19c4-.500 7 0 9 1.500 2-1.500 5-2 9-1.500V4.500c-4-.500-7 0-9 1.500z"/><path d="M12 6v14"/>',
    notebook: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M3 7h4M3 12h4M3 17h4M13 8h3"/>',
    star: '<path d="M12 3.500l2.600 5.300 5.900.900-4.300 4.100 1 5.800-5.200-2.800-5.200 2.800 1-5.800-4.300-4.100 5.900-.900z"/>',
    medal: '<circle cx="12" cy="15" r="6"/><path d="M8.500 10L5 3h5l2 4 2-4h5l-3.500 7M12 13v4"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.500-4.500"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.800 2.800L16.500 9.500"/>',
    progress: '<circle cx="12" cy="12" r="9"/><path d="M12 7a5 5 0 0 1 0 10z" fill="currentColor" stroke="none"/>',
    circle: '<circle cx="12" cy="12" r="9"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    link: '<path d="M10 14a4 4 0 0 0 6 .500l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500"/><path d="M14 10a4 4 0 0 0-6-.500l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pin: '<path d="M12 21s-6-5.500-6-11a6 6 0 0 1 12 0c0 5.500-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
    bolt: '<path d="M13 3L5 13.500h6L11 21l8-10.500h-6z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8M10 17h4"/>',
    spark: '<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>',
    save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'
  };
  FA.icon = function (name, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || P.circle) + '</svg>';
  };
  var nivel = { junior: 'sprout', pleno: 'rocket', senior: 'compass' };
  FA.levels.forEach(function (v) { v.icon = FA.icon(nivel[v.id]); });
})();
/* anel de progresso: círculo SVG com preenchimento animado; o texto vai no centro */
FA.ring = function (pct, cls, miolo) {
  return '<span class="aro ' + (cls || '') + '"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="aro-base" cx="22" cy="22" r="19"/><circle class="aro-fill" cx="22" cy="22" r="19" pathLength="100" style="stroke-dasharray:100;stroke-dashoffset:' + (100 - pct) + (pct ? '' : ';opacity:0') + '"/></svg><span class="aro-txt">' + (miolo === undefined ? pct + '%' : miolo) + '</span></span>';
};

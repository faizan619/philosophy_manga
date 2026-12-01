// Original character designs for the Of Mice and Men manga.
// These are drawn from simple shapes, not copied from any published illustration.
(function () {
  var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML =
    '<defs>' +
    // George: small, quick, wears a flat cap and a worn vest
    '<symbol id="george" viewBox="0 0 100 150">' +
      '<path d="M30 56 L22 100 M70 56 L78 100" stroke="#6b5a3e" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="22" cy="102" r="5" fill="#f0c9a4"/><circle cx="78" cy="102" r="5" fill="#f0c9a4"/>' +
      '<path d="M30 52 Q50 42 70 52 L72 112 H28Z" fill="#6b5a3e" stroke="#2a2533" stroke-width="2.4"/>' +
      '<path d="M38 52 L50 70 L62 52" fill="#f4efe2" stroke="#2a2533" stroke-width="2"/>' +
      '<path d="M42 110 L40 146 M58 110 L60 146" stroke="#3e3a48" stroke-width="10" stroke-linecap="round"/>' +
      '<circle cx="50" cy="32" r="14" fill="#f0c9a4" stroke="#2a2533" stroke-width="2.4"/>' +
      '<path d="M34 26 Q50 12 66 26 Z" fill="#4f4c57" stroke="#2a2533" stroke-width="2"/>' +
      '<path d="M30 26 H70 L66 30 H34Z" fill="#4f4c57" stroke="#2a2533" stroke-width="2"/>' +
      '<circle cx="45" cy="34" r="1.8" fill="#2a2533"/><circle cx="55" cy="34" r="1.8" fill="#2a2533"/>' +
    '</symbol>' +
    // Lennie: very large, slightly hunched, childlike face, huge hands, no hat
    '<symbol id="lennie" viewBox="0 0 120 160">' +
      '<path d="M30 70 L14 118 M90 70 L106 118" stroke="#6e7fa6" stroke-width="16" stroke-linecap="round"/>' +
      '<ellipse cx="12" cy="126" rx="13" ry="11" fill="#f0c9a4" stroke="#2a2533" stroke-width="2"/>' +
      '<ellipse cx="108" cy="126" rx="13" ry="11" fill="#f0c9a4" stroke="#2a2533" stroke-width="2"/>' +
      '<path d="M44 128 L40 158 M76 128 L80 158" stroke="#3e3a48" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M26 64 Q60 50 94 64 L102 126 Q60 140 18 126Z" fill="#6e7fa6" stroke="#2a2533" stroke-width="2.4"/>' +
      '<circle cx="62" cy="44" r="14" fill="#f0c9a4" stroke="#2a2533" stroke-width="2.4"/>' +
      '<path d="M48 40 Q62 22 76 40 Q70 34 62 34 Q54 34 48 40Z" fill="#7a5a3a"/>' +
      '<circle cx="57" cy="45" r="1.8" fill="#2a2533"/><circle cx="67" cy="45" r="1.8" fill="#2a2533"/>' +
      '<path d="M58 52 Q62 55 66 52" stroke="#2a2533" stroke-width="1.6" fill="none"/>' +
    '</symbol>' +
    // Crooks: the stable hand, bent over with a stiff back, wears round spectacles
    '<symbol id="crooks" viewBox="0 0 100 150">' +
      '<path d="M26 60 Q40 40 60 52 Q76 62 70 112 L72 116 H28 L30 108Z" fill="#8a6b4a" stroke="#2a2533" stroke-width="2.4"/>' +
      '<path d="M26 98 L16 128 M70 98 L80 124" stroke="#8a6b4a" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="16" cy="130" r="5" fill="#8a6b4a"/><circle cx="80" cy="126" r="5" fill="#8a6b4a"/>' +
      '<path d="M40 112 L38 146 M58 112 L62 146" stroke="#3e3a48" stroke-width="10" stroke-linecap="round"/>' +
      '<circle cx="50" cy="36" r="13" fill="#8a6b4a" stroke="#2a2533" stroke-width="2.4"/>' +
      '<path d="M40 32 Q50 24 60 32" fill="#2a2533"/>' +
      '<circle cx="45" cy="38" r="4" fill="none" stroke="#2a2533" stroke-width="1.6"/><circle cx="56" cy="38" r="4" fill="none" stroke="#2a2533" stroke-width="1.6"/>' +
      '<path d="M46 50 Q50 52 54 50" stroke="#2a2533" stroke-width="1.6" fill="none"/>' +
    '</symbol>' +
    // Curley's wife: curled hair, bright red lips, a flat expression
    '<symbol id="curleywife" viewBox="0 0 100 150">' +
      '<path d="M32 62 Q50 52 68 62 L76 124 Q50 134 24 124Z" fill="#c4456b" stroke="#2a2533" stroke-width="2.4"/>' +
      '<path d="M32 78 L22 104 M68 78 L78 104" stroke="#c4456b" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="22" cy="106" r="4.5" fill="#f0c9a4"/><circle cx="78" cy="106" r="4.5" fill="#f0c9a4"/>' +
      '<path d="M40 124 L38 146 M60 124 L62 146" stroke="#3e3a48" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="50" cy="42" r="14" fill="#f0c9a4" stroke="#2a2533" stroke-width="2.4"/>' +
      '<path d="M34 42 Q34 20 50 22 Q66 20 66 42 Q62 34 56 36 Q50 30 42 34 Q36 36 34 42Z" fill="#b5581f" stroke="#2a2533" stroke-width="1.6"/>' +
      '<circle cx="45" cy="44" r="1.6" fill="#2a2533"/><circle cx="55" cy="44" r="1.6" fill="#2a2533"/>' +
      '<path d="M45 52 Q50 50 55 52" stroke="#b5241b" stroke-width="2.4" fill="none"/>' +
    '</symbol>' +
    // A small grey field mouse
    '<symbol id="mouse" viewBox="0 0 60 40">' +
      '<path d="M8 26 Q0 34 4 36" stroke="#8c8790" stroke-width="2" fill="none"/>' +
      '<ellipse cx="30" cy="26" rx="20" ry="11" fill="#a9a6ae" stroke="#2a2533" stroke-width="2"/>' +
      '<circle cx="46" cy="16" r="6" fill="#a9a6ae" stroke="#2a2533" stroke-width="2"/>' +
      '<circle cx="50" cy="22" r="1.6" fill="#2a2533"/>' +
    '</symbol>' +
    '</defs>';
  document.body.insertBefore(svg, document.body.firstChild);
})();

// 촌수: 위로 올라간 수 + 아래로 내려온 수. 형제자매는 위 1 + 아래 1이다
(function () {
  var N = { '1,0': '부모', '2,0': '조부모', '3,0': '증조부모', '4,0': '고조부모', '0,1': '아들딸', '0,2': '손주', '0,3': '증손', '0,4': '현손', '1,1': '형제자매', '2,1': '부모님의 형제자매 (삼촌, 고모, 이모)', '1,2': '조카', '3,1': '조부모님의 형제자매', '1,3': '조카의 자녀', '4,1': '증조부모님의 형제자매', '1,4': '조카의 손주', '2,2': '사촌', '3,2': '부모님의 사촌 (당숙, 종숙)', '2,3': '사촌의 자녀 (종질)', '3,3': '육촌 (재종)', '4,2': '조부모님의 사촌', '2,4': '사촌의 손주', '4,3': '부모님의 육촌 (재종숙)', '3,4': '육촌의 자녀', '4,4': '팔촌 (삼종)' };
  window.chon = function (path) {
    var up = 0, down = 0, sib = 0;
    for (var i = 0; i < path.length; i++) { var c = path[i]; if (c === 'u') { if (sib || down) return null; up++; } else if (c === 's') { if (sib || down) return null; sib = 1; } else { if (up && !sib) return null; down++; } }
    up += sib; down += sib;
    return { n: up + down, name: N[up + ',' + down] || '', up: up, down: down };
  };
  if (typeof document === 'undefined') return;
  function $(i) { return document.getElementById(i); }
  var p = 'usd', T = { u: '부모', s: '형제자매', d: '자녀' };
  function draw() {
    var r = window.chon(p);
    $('c1').textContent = p ? '나의 ' + p.split('').map(function (c) { return T[c]; }).join('의 ') : '아래에서 한 단계씩 눌러 보세요';
    $('c2').textContent = p ? r.n + '촌' : '나'; $('c3').textContent = p ? (r.name ? r.name + ' 사이예요. ' : '') + (r.up ? '위로 ' + r.up : '') + (r.up && r.down ? ', ' : '') + (r.down ? '아래로 ' + r.down : '') + ' 단계를 세었어요.' : '';
    [].forEach.call(document.querySelectorAll('[data-s]'), function (b) { var q = window.chon(p + b.dataset.s); b.disabled = !q || q.up > 4 || q.down > 4; });
    $('cb').disabled = !p;
  }
  var sent; [].forEach.call(document.querySelectorAll('[data-s]'), function (b) { b.onclick = function () { p += b.dataset.s; draw(); if (!sent) { sent = 1; gtag('event', 'chon_calc'); } }; });
  $('cb').onclick = function () { p = p.slice(0, -1); draw(); }; $('cr').onclick = function () { p = ''; draw(); };
  draw();
})();

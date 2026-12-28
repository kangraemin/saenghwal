// 기일 → 해마다 양력 제삿날. klc.js(korean-lunar-calendar)가 먼저 있어야 한다
(function () {
  var W = '일월화수목금토';
  function solar(y, m, d) { var c = new KoreanLunarCalendar(); return c.setLunarDate(y, m, d, false) ? c.getSolarCalendar() : null; }
  // 음력 30일이 없는 달이면 그달 마지막 날(29일)로 보여 준다
  window.gijil = function (kind, y, m, d, leap, from) {
    var c = new KoreanLunarCalendar(), l;
    if (kind === 's') { if (!c.setSolarDate(y, m, d)) return null; l = c.getLunarCalendar(); }
    else { if (!c.setLunarDate(y, m, d, leap)) return null; l = c.getLunarCalendar(); if (l.month !== m || l.day !== d || !!l.intercalation !== leap) return null; }
    var out = [];
    for (var yy = +from.slice(0, 4) - 1; out.length < 5 && yy < 2050; yy++) {
      var s = solar(yy, l.month, l.day), less = false;
      if (!s && l.day === 30) { s = solar(yy, l.month, 29); less = true; }
      if (!s) continue;
      var iso = s.year + '-' + ('0' + s.month).slice(-2) + '-' + ('0' + s.day).slice(-2);
      if (iso >= from) out.push({ iso: iso, y: s.year, m: s.month, d: s.day, w: W[new Date(s.year, s.month - 1, s.day).getDay()], less: less });
    }
    return { lunar: l, list: out };
  };
  if (typeof document === 'undefined' || !document.getElementById('gf')) return;
  function $(i) { return document.getElementById(i); }
  function draw() {
    var kind = $('cal').value; $('leapbox').hidden = kind === 's';
    var now = new Date(Date.now() + 324e5).toISOString().slice(0, 10);
    var y = +$('gy').value, r = y >= 1900 && y <= +now.slice(0, 4) ? window.gijil(kind, y, +$('gm').value, +$('gd').value, kind === 'l' && $('leap').checked, now) : null;
    $('gt').replaceChildren(); $('gn').textContent = '';
    if (!r) { $('g1').textContent = '날짜를 확인해 주세요'; $('g2').textContent = '없는 날짜예요'; $('g3').textContent = '1900년부터 올해까지, 달력에 있는 날짜만 계산해요.'; return; }
    var f = r.list[0], l = r.lunar;
    $('g1').textContent = '다음 제삿날'; $('g2').textContent = f.y + '년 ' + f.m + '월 ' + f.d + '일 (' + f.w + ')';
    $('g3').textContent = '음력 기일은 ' + (l.intercalation ? '윤' : '') + l.month + '월 ' + l.day + '일이에요.';
    r.list.forEach(function (x) { var tr = document.createElement('tr'); [x.y + '년', x.m + '월 ' + x.d + '일 (' + x.w + ')' + (x.less ? ' 음력 29일' : '')].forEach(function (t) { var td = document.createElement('td'); td.textContent = t; tr.appendChild(td); }); $('gt').appendChild(tr); });
    var n = []; if (l.intercalation) n.push('윤달에 돌아가셔서 같은 숫자의 평달로 계산했어요. 집안마다 다르니 어른께 여쭤 보세요.');
    if (r.list.some(function (x) { return x.less; })) n.push('음력 30일이 없는 해는 29일로 계산했어요. 집안마다 달라요.'); $('gn').textContent = n.join(' ');
  }
  ['cal', 'gy', 'gm', 'gd', 'leap'].forEach(function (i) { $(i).addEventListener('input', draw); }); draw();
})();

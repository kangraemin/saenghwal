// 49재(7일마다 일곱 번)와 삼우제 날짜. 화면이 없으면 계산 함수만 남긴다
(function () {
  var G = '갑을병정무기경신임계', B = '자축인묘진사오미신유술해', W = '일월화수목금토', DAY = 864e5;
  function at(y, m, d) { var t = Date.UTC(y, m - 1, d), x = new Date(t); return x.getUTCMonth() === m - 1 && x.getUTCDate() === d ? t : null; }
  // 율리우스일 + 49를 60으로 나눈 나머지가 갑자(0)부터 센 일진이다. 1970년 1월 1일은 신사일(17)
  function gz(t) { return (t / DAY + 2440588 + 49) % 60; }
  function out(t) { var x = new Date(t), g = gz(t); return { iso: x.toISOString().slice(0, 10), y: x.getUTCFullYear(), m: x.getUTCMonth() + 1, d: x.getUTCDate(), w: W[x.getUTCDay()], gz: G[g % 10] + B[g % 12] }; }
  window.sasipgu = function (y, m, d) { var t = at(y, m, d); return t === null ? null : [1, 2, 3, 4, 5, 6, 7].map(function (n) { return out(t + (n * 7 - 1) * DAY); }); };
  // 재우는 초우 다음 첫 유일(을·정·기·신·계), 삼우는 재우 다음 날
  window.uje = function (y, m, d) { var t = at(y, m, d); if (t === null) return null; var j = t + DAY; while (gz(j) % 2 === 0) j += DAY; return { cho: out(t), jae: out(j), sam: out(j + DAY), now: out(t + 2 * DAY) }; };
  if (typeof document === 'undefined') return;
  function $(i) { return document.getElementById(i); }
  function txt(x) { return x.y + '년 ' + x.m + '월 ' + x.d + '일 (' + x.w + ')'; }
  function row(a, b, big) { var tr = document.createElement('tr'); [a, b].forEach(function (t) { var td = document.createElement('td'); td.textContent = t; if (big) td.style.fontWeight = 700; tr.appendChild(td); }); $('ut').appendChild(tr); }
  function draw() {
    var y = +$('uy').value, m = +$('um').value, d = +$('ud').value, ok = y >= 1900 && y <= 2100;
    $('ut').replaceChildren();
    var L = $('uf').dataset.kind === '49' ? ok && window.sasipgu(y, m, d) : null, U = $('uf').dataset.kind === '3' ? ok && window.uje(y, m, d) : null;
    if (!L && !U) { $('u1').textContent = '날짜를 확인해 주세요'; $('u2').textContent = '없는 날짜예요'; $('u3').textContent = ''; return; }
    if (L) { $('u1').textContent = '49재 (막재)'; $('u2').textContent = txt(L[6]); $('u3').textContent = '돌아가신 날을 첫째 날로 세면 49일째예요.'; L.forEach(function (x, i) { row(['첫재', '2재', '3재', '4재', '5재', '6재', '막재'][i], txt(x), i === 6); }); }
    else { var same = U.now.iso === U.sam.iso; $('u1').textContent = '삼우제, 장례 치르고 사흘째'; $('u2').textContent = txt(U.now); $('u3').textContent = same ? '옛 예법으로 세어도 같은 날이에요.' : '옛 예법으로 세면 ' + U.sam.m + '월 ' + U.sam.d + '일 (' + U.sam.w + ')이에요.'; row('초우', txt(U.cho) + ' ' + U.cho.gz + '일'); row('재우', txt(U.jae) + ' ' + U.jae.gz + '일'); row('삼우', txt(U.sam) + ' ' + U.sam.gz + '일', 1); }
  }
  var n = new Date(Date.now() + 324e5); $('uy').value = n.getUTCFullYear(); $('um').value = n.getUTCMonth() + 1; $('ud').value = n.getUTCDate();
  var sent; ['uy', 'um', 'ud'].forEach(function (i) { $(i).addEventListener('input', function () { draw(); if (!sent) { sent = 1; gtag('event', 'uje_calc', { kind: $('uf').dataset.kind }); } }); });
  draw();
})();

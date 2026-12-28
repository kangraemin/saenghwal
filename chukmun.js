// 기제사 축문. klc.js와 gijil.js가 먼저 있어야 한다
(function () {
  var G = '甲乙丙丁戊己庚辛壬癸', B = '子丑寅卯辰巳午未申酉戌亥', g = '갑을병정무기경신임계', b = '자축인묘진사오미신유술해', NH = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'], NK = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십'];
  function num(n, L) { return n <= 10 ? L[n] : (n < 20 ? '' : L[Math.floor(n / 10)]) + L[10] + (n % 10 ? L[n % 10] : ''); }
  function pair(i) { return [G[i % 10] + B[i % 12], g[i % 10] + b[i % 12]]; }
  function dayIdx(y, m, d) { return (Date.UTC(y, m - 1, d) / 864e5 + 2440588 + 49) % 60; }
  // 양력 제삿날 → 축문 첫 줄에 쓰는 해, 음력 달, 초하루 일진, 날, 그날 일진
  window.chukDate = function (y, m, d) {
    var c = new KoreanLunarCalendar(); if (!c.setSolarDate(y, m, d)) return null;
    var l = c.getLunarCalendar(), i = dayIdx(y, m, d), Y = pair((l.year + 5996) % 60), S = pair((i - l.day + 61) % 60), D = pair(i);
    var mh = (l.intercalation ? '閏' : '') + (l.month === 1 ? '正' : num(l.month, NH)) + '月', mk = (l.intercalation ? '윤' : '') + ({ 1: '정', 6: '유', 10: '시' }[l.month] || num(l.month, NK)) + '월';
    return { h: '維歲次 ' + Y[0] + ' ' + mh + ' ' + S[0] + '朔 ' + num(l.day, NH) + '日 ' + D[0], k: '유세차 ' + Y[1] + ' ' + mk + ' ' + S[1] + '삭 ' + num(l.day, NK) + '일 ' + D[1], plain: Y[1] + '년 ' + (l.intercalation ? '윤' : '') + '음력 '.slice(l.intercalation ? 3 : 0) + l.month + '월 ' + l.day + '일' };
  };
  var K = [['', '孝子', '효자', '아들', '아버지', '어머니'], ['祖', '孝孫', '효손', '손자', '할아버지', '할머니', '조'], ['曾祖', '孝曾孫', '효증손', '증손', '증조할아버지', '증조할머니', '증조'], ['高祖', '孝玄孫', '효현손', '현손', '고조할아버지', '고조할머니', '고조']];
  // o: gen 0~3, woman 어머니 쪽 기일, both 두 분 함께, name 제주, clan [한자, 한글]
  window.chukmun = function (o) {
    var k = K[o.gen], t = window.chukDate(o.y, o.m, o.d); if (!t) return null;
    var far = k[6] || '', A = '顯' + k[0] + '考', a = '현' + far + '고', E = '顯' + k[0] + '妣', e = '현' + far + '비', H = [t.h, k[1] + ' ' + o.name + ' 敢昭告于'], R = [t.k, k[2] + ' ' + o.name + ' 감소고우'];
    if (!o.woman || o.both) { H.push(A + '學生府君'); R.push(a + '학생부군'); }
    if (o.woman || o.both) { H.push(E + '孺人' + o.clan[0]); R.push(e + '유인' + o.clan[1]); }
    H.push('歲序遷易', (o.woman ? E : A) + ' 諱日復臨', '追遠感時 ' + (o.gen ? '不勝永慕' : '昊天罔極'), '謹以 淸酌庶羞 恭伸奠獻 尙', '饗');
    R.push('세서천역', (o.woman ? e : a) + ' 휘일부림', '추원감시 ' + (o.gen ? '불승영모' : '호천망극'), '근이 청작서수 공신전헌 상', '향');
    var who = o.woman ? k[5] : k[4], bat = (o.name.charCodeAt(o.name.length - 1) - 44032) % 28 > 0;
    return { h: H, r: R, plain: [t.plain + '에', k[3] + ' ' + o.name + (bat || o.name.slice(-1) === '○' ? '은' : '는') + ' 삼가 아룁니다.', '해가 바뀌어 ' + who + ' 돌아가신 날이 다시 돌아오니', o.gen ? '길이 사모하는 마음을 이기지 못하겠습니다.' : '은혜가 하늘처럼 크고 넓어 끝이 없습니다.', '맑은 술과 여러 음식을 올리오니', '흠향하시옵소서.'] };
  };
  if (typeof document === 'undefined') return;
  function $(i) { return document.getElementById(i); }
  var C = JSON.parse($('clans').textContent), who = '0', last;
  function dates() {
    var s = $('cal').value === 's'; $('leapbox').hidden = s;
    var now = new Date(Date.now() + 324e5).toISOString().slice(0, 10), y = +$('gy').value, r = y >= 1900 && y <= +now.slice(0, 4) ? window.gijil(s ? 's' : 'l', y, +$('gm').value, +$('gd').value, !s && $('leap').checked, now) : null, keep = $('yr').selectedIndex;
    $('yr').replaceChildren(); (r ? r.list : []).forEach(function (x) { var o = document.createElement('option'); o.value = x.iso; o.textContent = x.y + '년 ' + x.m + '월 ' + x.d + '일 (' + x.w + ')'; $('yr').appendChild(o); });
    if (r) $('yr').selectedIndex = Math.max(0, keep); draw();
  }
  function draw() {
    var i = +who, woman = i % 2 === 1, both = $('both').checked, c = C[$('clan').value], bad = !$('yr').value;
    $('own').hidden = $('own2').hidden = !!c; $('clanbox').hidden = !woman && !both; $('bad').hidden = !bad; $('res').hidden = bad;
    [].forEach.call(document.querySelectorAll('[data-k]'), function (x) { x.setAttribute('aria-pressed', x.dataset.k === who); });
    if (bad) return;
    var s = $('yr').value.split('-'); last = window.chukmun({ gen: Math.floor(i / 2), woman: woman, both: both, name: $('nm').value.trim() || '○○', clan: c ? [c[1], c[2]] : [$('own').value.trim() || '○○○氏', $('own2').value.trim() || '○○○씨'], y: +s[0], m: +s[1], d: +s[2] });
    ['mat', 'print'].forEach(function (id) { var p = document.createElement('div'); p.className = 'ck'; last.h.forEach(function (t) { var d = document.createElement('div'); d.textContent = t; if (/^[顯饗]/.test(t)) d.className = 'up'; p.appendChild(d); }); $(id).replaceChildren(p); });
    $('rd').replaceChildren.apply($('rd'), last.r.map(function (t) { var li = document.createElement('li'); li.textContent = t; return li; }));
    $('pl').textContent = last.plain.join(' ');
  }
  ['cal', 'gy', 'gm', 'gd', 'leap'].forEach(function (i) { $(i).addEventListener('input', dates); });
  ['yr', 'both', 'clan', 'own', 'own2', 'nm'].forEach(function (i) { $(i).addEventListener('input', draw); });
  [].forEach.call(document.querySelectorAll('[data-k]'), function (x) { x.onclick = function () { who = x.dataset.k; draw(); gtag('event', 'chukmun_pick', { who: who }); }; });
  function copy(t) { navigator.clipboard.writeText(t).then(function () { $('msg').textContent = '복사했어요.'; }, function () { $('msg').textContent = '복사하지 못했어요. 글자를 길게 눌러 복사해 주세요.'; }); gtag('event', 'chukmun_copy'); }
  $('pr').onclick = function () { gtag('event', 'chukmun_print'); print(); };
  $('cp').onclick = function () { copy(last.h.join('\n')); }; $('ck').onclick = function () { copy(last.plain.join('\n')); };
  dates();
})();

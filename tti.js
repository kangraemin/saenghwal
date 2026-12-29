// 설날을 기준으로 태어난 날의 띠를 찾는다. 설날: 2026-02-17, 2027-02-07, 2028-01-27, 2029-02-13
function ttiOf(d) { return d < '2026-02-17' || d > '2029-02-12' ? '' : d < '2027-02-07' ? '말띠' : d < '2028-01-27' ? '양띠' : '원숭이띠'; }
if (typeof document !== 'undefined' && document.getElementById('td')) (function () {
  var i = document.getElementById('td');
  function draw() {
    var t = ttiOf(i.value), near = i.value >= '2027-02-04' && i.value <= '2027-02-06';
    document.getElementById('t1').textContent = t || '날짜를 다시 골라 주세요';
    document.getElementById('t2').textContent = !t ? '2026년 2월 17일부터 2029년 2월 12일까지 볼 수 있어요.' : near ? '설날 전이라 말띠예요. 입춘을 기준으로 보는 곳에서는 양띠라고도 해요.' : '설날을 기준으로 본 띠예요.';
  }
  i.addEventListener('input', draw); draw();
})();

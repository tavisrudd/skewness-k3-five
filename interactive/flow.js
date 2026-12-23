'use strict';
const PUBLIC=false;
const bounds = [[8 * 290 ** 2, 300 ** 2], [8 * 314 ** 2, 299 ** 2]];
const [lower, upper] = bounds;
const candidates = document.querySelectorAll('input[name="candidate"]');
const pointer = document.getElementById('pointer');
const comparison = document.getElementById('comparison');
function select(candidate) {
  pointer.setAttribute('transform', `translate(${(candidate - 8) * 132} 0)`);
  if (candidate * lower[1] <= lower[0]) {
    comparison.textContent = `${candidate} lies below the lower bound.`;
  } else if (candidate * upper[1] >= upper[0]) {
    comparison.textContent = `${candidate} lies above the upper bound.`;
  } else {
    comparison.textContent = `${candidate} lies strictly between both bounds. Positivity gives T = T*.`;
  }
}
for (const input of candidates) {
  input.addEventListener('change', () => select(Number(input.value)));
}
select(8);
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#proof-lem:separation';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}

// Prints today's date the way the machine on a milk carton does: 5 by 7 dots a character.
const glyphs = Object.fromEntries(`0ehjlphe 14c4444e 2eh1248v 3v2421he 426aiv22 5vgu11he 668guhhe 7v124888 8ehhehhe 9ehhf12c Aehhvhhh Buhhuhhu Cehggghe Dsihhhis Evgguggv Fvgguggg Gehgnhhf J72222ic Lggggggv Mhrllhhh Nhhpljhh Oehhhhhe Puhhuggg Ruhhukih Sfgge11u Tv444444 Uhhhhhhe Vhhhhha4 Yhhha444`
  .split(' ').map(g => [g[0], [...g.slice(1)].map(row => parseInt(row, 32))]));

function print(text) {
  let left = 0, dots = '';
  for (const c of text) {
    if (c === ' ') { left += 3; continue; }
    if (c === '.') { dots += dot(left, 6); left += 2; continue; }
    glyphs[c].forEach((row, y) => { for (let x = 0; x < 5; x++) if (row >> (4 - x) & 1) dots += dot(left + x, y); });
    left += 6;
  }
  return `<svg viewBox="0 0 ${left - 1} 7" aria-hidden="true"><path d="${dots}"/></svg>`;
}
const dot = (x, y) => `M${x + .02} ${y + .5}a.48 .48 0 1 0 .96 0a.48 .48 0 1 0-.96 0`;

const now = new Date(), chinese = document.documentElement.lang.startsWith('zh');
const month = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')[now.getMonth()];
const day = chinese ? `${now.getMonth() + 1}.${now.getDate()}` : `${month} ${now.getDate()}`;
for (const place of document.querySelectorAll('[data-today]')) {
  const withYear = place.dataset.today === 'year';
  place.innerHTML = print(!withYear ? day : chinese ? `${now.getFullYear()}.${day}` : `${day} ${now.getFullYear()}`);
}

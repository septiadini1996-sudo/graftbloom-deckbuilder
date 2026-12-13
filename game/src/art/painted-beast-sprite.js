// The hero beast, painted with anatomy instead of drawn in code.
// FOXMOSSVINE was painted on flat magenta, chroma-keyed and
// despilled into one transparent sprite: fox crown with a flower
// wreath, moss body with stitched graft seams and brass buttons,
// vine root curling behind. Code-drawn shapes could not reach
// this class of figure; a painted sprite can.
// The vector beast still draws every other graft in the game,
// so all 110,592 combinations keep their own readable figure.
// This sprite is the legend the cover and the parade lead with.
export const PAINTED_BEAST_SRC = 'assets/beast-painted.webp';
export const PAINTED_BEAST_ALT =
  'FOXMOSSVINE, a grafted garden beast: fox head with a flower crown, ' +
  'moss body stitched with brass buttons, curling vine tail';
export function paintedBeastImg(cls = 'paintedbeast') {
  return `<img class="${cls}" src="${PAINTED_BEAST_SRC}" ` +
    `alt="${PAINTED_BEAST_ALT}" draggable="false">`;
}
export function paintedBeastWithShadow(cls = 'paintedbeast') {
  return `<div class="paintedwrap">` +
    `<div class="paintedshadow"></div>${paintedBeastImg(cls)}</div>`;
}

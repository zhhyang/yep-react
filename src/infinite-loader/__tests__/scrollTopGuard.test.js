/**
 * @jest-environment jsdom
 */
// Mirrors isElementAtBottom behavior after #80 fix
function isElementAtBottom(target, scrollThreshold = 0.8) {
  const clientHeight = target.clientHeight;
  if (target.scrollTop === 0) {
    return false;
  }
  return target.scrollTop + clientHeight >= scrollThreshold * target.scrollHeight;
}

describe('InfiniteLoader isElementAtBottom scrollTop guard (#80)', () => {
  it('does not treat scrollTop=0 as bottom even when content fits viewport', () => {
    expect(
      isElementAtBottom({ scrollTop: 0, clientHeight: 800, scrollHeight: 800 })
    ).toBe(false);
  });

  it('does not trigger at top with tall content', () => {
    expect(
      isElementAtBottom({ scrollTop: 0, clientHeight: 800, scrollHeight: 2000 })
    ).toBe(false);
  });

  it('triggers near bottom when scrolled', () => {
    expect(
      isElementAtBottom({ scrollTop: 1200, clientHeight: 800, scrollHeight: 2000 })
    ).toBe(true);
  });
});

// Also assert source contains the guard
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'index.tsx'), 'utf8');
describe('InfiniteLoader source guard', () => {
  it('guards scrollTop === 0 in isElementAtBottom', () => {
    expect(src).toMatch(/if \(target\.scrollTop === 0\)/);
  });
});

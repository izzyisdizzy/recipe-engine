// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest';
import { initRecipeVersion } from './recipe-version';

function setup() {
  document.body.innerHTML =
    '<button data-vegan-toggle aria-pressed="false" hidden>Vegan version</button>' +
    '<section id="o" data-recipe-version="original"></section>' +
    '<section id="v" data-recipe-version="vegan" hidden></section>' +
    '<section id="shared"></section>';
  const get = (id: string) => document.getElementById(id)!;
  return { btn: document.querySelector('button')!, original: get('o'), vegan: get('v'), shared: get('shared') };
}

describe('initRecipeVersion', () => {
  it('reveals the button and opens on the original', () => {
    const { btn, original, vegan } = setup();
    initRecipeVersion();
    expect(btn.hidden).toBe(false);
    expect(original.hidden).toBe(false);
    expect(vegan.hidden).toBe(true);
  });

  it('swaps versions on click and back, leaving shared sections alone', () => {
    const { btn, original, vegan, shared } = setup();
    initRecipeVersion();

    btn.click();
    expect(btn.getAttribute('aria-pressed')).toBe('true');
    expect([original.hidden, vegan.hidden, shared.hidden]).toEqual([true, false, false]);

    btn.click();
    expect(btn.getAttribute('aria-pressed')).toBe('false');
    expect([original.hidden, vegan.hidden, shared.hidden]).toEqual([false, true, false]);
  });

  it('does nothing on a recipe without a vegan version', () => {
    document.body.innerHTML = '<section></section>';
    expect(() => initRecipeVersion()).not.toThrow();
    expect(document.querySelector('section')!.hidden).toBe(false);
  });
});

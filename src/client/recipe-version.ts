/**
 * The "Vegan version" button on recipes that have one.
 *
 * Both versions are baked into the page: every element that belongs to only one carries
 * `data-recipe-version`, and the vegan ones ship `hidden`. This module shows one version at a
 * time. The button ships `hidden` too, so without JavaScript the page is just the original.
 *
 * Units, scale and inline amounts need no help here: those modules drive both versions at once,
 * so whatever is chosen carries across. The choice isn't stored: a recipe always opens as written.
 */

/** Show the elements of one version (and hide the other's). Unversioned elements are untouched. */
export function applyRecipeVersion(version: 'original' | 'vegan', root: ParentNode = document): void {
  for (const el of root.querySelectorAll<HTMLElement>('[data-recipe-version]')) {
    el.hidden = el.dataset.recipeVersion !== version;
  }
}

/** Reveal and wire the button. Its pressed look is CSS keyed on `aria-pressed`. */
export function initRecipeVersion(
  btn: HTMLElement | null = document.querySelector<HTMLElement>('[data-vegan-toggle]')
): void {
  if (!btn) return;
  btn.hidden = false;
  btn.addEventListener('click', () => {
    const vegan = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(vegan));
    applyRecipeVersion(vegan ? 'vegan' : 'original');
  });
}

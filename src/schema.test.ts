import { describe, it, expect } from 'vitest';
import type { SchemaContext } from 'astro/content/config';
import { z } from 'astro/zod';
import { recipeSchema } from './schema';

const schema = recipeSchema({ image: () => z.any() } as unknown as SchemaContext);
const ingredients = [{ items: [{ name: 'butter' }] }];
const base = { title: 'Toast', category: 'side', ingredients, steps: [{ items: ['Butter it.'] }] };

describe('recipeSchema vegan', () => {
  it('is optional', () => {
    expect(schema.parse(base).vegan).toBeUndefined();
  });

  it('needs only ingredients, leaving omitted steps and notes undefined to inherit', () => {
    expect(schema.parse({ ...base, vegan: { ingredients } }).vegan).toEqual({ ingredients });
  });

  it('rejects a vegan version with no ingredients', () => {
    expect(schema.safeParse({ ...base, vegan: { notes: ['Swap the butter.'] } }).success).toBe(false);
    expect(schema.safeParse({ ...base, vegan: { ingredients: [] } }).success).toBe(false);
  });
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { assess, estimate } from '../assets/consulting-data.mjs';

test('calcula capacidad mensual y anual con 52 semanas, sin confundir valor con ahorro', () => {
  const result = estimate({ workers: 5, hours: 8, cost: 30, reduction: 30 });
  for (const [key, expected] of Object.entries({ monthlyHours: 52, monthlyValue: 1560, annualValue: 18720 })) assert.ok(Math.abs(result[key] - expected) < 1e-8);
});
test('cero reducción y cero horas no producen capacidad', () => {
  for (const values of [{ hours: 8, reduction: 0 }, { hours: 0, reduction: 100 }]) assert.equal(estimate({ workers: 10, cost: 50, ...values }).annualValue, 0);
});
test('el costo cero conserva horas y elimina valor económico', () => {
  const result = estimate({ workers: 2, hours: 6, cost: 0, reduction: 100 });
  assert.equal(result.monthlyHours, 52); assert.equal(result.annualValue, 0);
});
test('rechaza negativos, no finitos, porcentajes fuera de rango y trabajadores fraccionarios', () => {
  const base = { workers: 5, hours: 8, cost: 30, reduction: 30 };
  for (const patch of [{ workers: 0 }, { workers: 1.5 }, { workers: 100001 }, { hours: -1 }, { hours: 169 }, { cost: Infinity }, { cost: NaN }, { reduction: 101 }, { reduction: -1 }]) assert.throws(() => estimate({ ...base, ...patch }), RangeError);
});
test('las fronteras de madurez son coherentes y no se presentan como certificación', () => {
  for (const [input, score, level] of [[Array(7).fill(0), 0, 'Exploración'], [Array(7).fill(1), 7, 'Exploración'], [[2,1,1,1,1,1,1], 8, 'En desarrollo'], [Array(7).fill(2), 14, 'En desarrollo'], [[3,2,2,2,2,2,2], 15, 'Base estructurada'], [Array(7).fill(3), 21, 'Base estructurada']]) {
    const result = assess(input); assert.equal(result.score, score); assert.equal(result.level, level);
  }
});
test('riesgo de gobierno se mantiene visible aunque el total sea alto', () => {
  const result = assess([3,3,3,3,3,0,3]);
  assert.equal(result.level, 'Base estructurada');
  assert.ok(result.priorities.includes('Gobierno'));
  assert.ok(result.recommendations.includes('Asesoría empresarial en IA'));
});
test('respuestas incompletas o fuera de rango no producen evaluación', () => {
  for (const answers of [[], Array(6).fill(1), [0,0,0,0,0,0,null], [0,0,0,0,0,0,4], [0,0,0,0,0,0,1.5]]) assert.throws(() => assess(answers), RangeError);
});

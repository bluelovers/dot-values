// @ts-nocheck

import { describe, it, type TestContext } from 'node:test';
import set from '../lib/set';
import split from 'split-string';

describe('set-value', () =>
{
	describe.skip('unsafe properties', () =>
	{
		it('should not allow setting constructor', (t: TestContext) =>
		{
			t.assert.throws(() => set({}, 'a.constructor.b', 'c'));
			t.assert.throws(() => set({}, 'a.constructor', 'c'));
			t.assert.throws(() => set({}, 'constructor', 'c'));
		});

		it('should not allow setting prototype', (t: TestContext) =>
		{
			t.assert.throws(() => set({}, 'a.prototype.b', 'c'));
			t.assert.throws(() => set({}, 'a.prototype', 'c'));
			t.assert.throws(() => set({}, 'prototype', 'c'));
		});

		it('should not allow setting __proto__', (t: TestContext) =>
		{
			t.assert.throws(() => set({}, '__proto__.b', 'c'));
			t.assert.throws(() => set({}, '__proto__', 'c'));
			t.assert.throws(() => set({}, '__proto__', 'c'));
		});
	});

	describe('set', () =>
	{
		it('should return non-objects', (t: TestContext) =>
		{
			const str = set('foo', 'a.b', 'c');
			t.assert.strictEqual(str, 'foo');
			const _null = set(null, 'a.b', 'c');
			t.assert.strictEqual(_null, null);
		});

		it('should set when key is a symbol', (t: TestContext) =>
		{
			const key = Symbol('foo');
			const obj = {};
			set(obj, key, 'bar');
			t.assert.strictEqual(obj[key], 'bar');
		});

		it('should set on the root of the object', (t: TestContext) =>
		{
			const o = {};
			set(o, 'foo', 'bar');
			t.assert.strictEqual(o.foo, 'bar');
		});

		it('should set the specified property.', (t: TestContext) =>
		{
			t.assert.deepStrictEqual(set({ a: 'aaa', b: 'b' }, 'a', 'bbb'), { a: 'bbb', b: 'b' });
		});

		it('should set a nested property', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.b', 'c');
			t.assert.strictEqual(o.a.b, 'c');
		});

		it('should set a nested property where the last key is a symbol', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.b', 'c');
			t.assert.strictEqual(o.a.b, 'c');
		});

		it('should support passing an array as the key', (t: TestContext) =>
		{
			const actual = set({ a: 'a', b: { c: 'd' } }, ['b', 'c', 'd'], 'eee');
			t.assert.deepStrictEqual(actual, { a: 'a', b: { c: { d: 'eee' } } });
		});

		it('should set a deeply nested value.', (t: TestContext) =>
		{
			const actual = set({ a: 'a', b: { c: 'd' } }, 'b.c.d', 'eee');
			t.assert.deepStrictEqual(actual, { a: 'a', b: { c: { d: 'eee' } } });
		});

		it('should allow keys to be whitespace', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a. .a', { y: 'z' });
			t.assert.deepStrictEqual(o.a[' '].a, { y: 'z' });
		});

		it('should extend an array', (t: TestContext) =>
		{
			const o = { a: [] };
			set(o, 'a.0', { y: 'z' });
			t.assert.ok(Array.isArray(o.a));
			t.assert.deepStrictEqual(o.a[0], { y: 'z' });
		});

		it.skip('should create an array if it does not already exist', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.0.a', { y: 'z' });
			set(o, 'a.1.b', { y: 'z' });
			set(o, 'a.2.c', { y: 'z' });
			set(o, 'b.0', { y: 'z' });
			set(o, '0', { y: 'z' });
			t.assert.ok(Array.isArray(o.a));
			t.assert.deepStrictEqual(o.a[0].a, { y: 'z' });
			t.assert.deepStrictEqual(o.a[1].b, { y: 'z' });
			t.assert.deepStrictEqual(o.a[2].c, { y: 'z' });
			t.assert.deepStrictEqual(o.b, [{ y: 'z' }]);
			t.assert.deepStrictEqual(o['0'], { y: 'z' });
		});

		it('should extend a function', (t: TestContext) =>
		{
			const log = () => {};
			const warning = () => {};
			const o = {};

			set(o, 'helpers.foo', log);
			set(o, 'helpers.foo.warning', warning);
			t.assert.strictEqual(typeof o.helpers.foo, 'function');
			t.assert.strictEqual(typeof o.helpers.foo.warning, 'function');
		});

		it('should extend an object in an array', (t: TestContext) =>
		{
			const o = { a: [{}, {}, {}] };
			set(o, 'a.0.a', { y: 'z' });
			set(o, 'a.1.b', { y: 'z' });
			set(o, 'a.2.c', { y: 'z' });
			t.assert.ok(Array.isArray(o.a));
			t.assert.deepStrictEqual(o.a[0].a, { y: 'z' });
			t.assert.deepStrictEqual(o.a[1].b, { y: 'z' });
			t.assert.deepStrictEqual(o.a[2].c, { y: 'z' });
		});

		it('should create a deeply nested property if it does not already exist', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.b.c.d.e', 'c');
			t.assert.strictEqual(o.a.b.c.d.e, 'c');
		});

		it('should not create a nested property if it does already exist', (t: TestContext) =>
		{
			const first = { name: 'Halle' };
			const o = { a: first };
			set(o, 'a.b', 'c');
			t.assert.strictEqual(o.a.b, 'c');
			t.assert.deepStrictEqual(o.a, first);
			t.assert.strictEqual(o.a.name, 'Halle');
		});

		it('should support immediate properties', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a', 'b');
			t.assert.strictEqual(o.a, 'b');
		});

		it('should use property paths to set nested values from the source object.', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.locals.name', { first: 'Brian' });
			set(o, 'b.locals.name', { last: 'Woodward' });
			set(o, 'b.locals.name.last', 'Woodward');
			t.assert.deepStrictEqual(
				o,
				{ a: { locals: { name: { first: 'Brian' } } }, b: { locals: { name: { last: 'Woodward' } } } },
			);
		});

		it('should delete the property when value is undefined', (t: TestContext) =>
		{
			const fixture = {};
			t.assert.deepStrictEqual(set(fixture, 'a.locals.name'), { a: { locals: {} } });
			t.assert.deepStrictEqual(set(fixture, 'b.locals.name'), { b: { locals: {} }, a: { locals: {} } });
			t.assert.deepStrictEqual(set({ a: 'a', b: { c: 'd' } }, 'b.c'), { a: 'a', b: {} });
		});

		it.skip('should return the entire object if no property is passed.', (t: TestContext) =>
		{
			t.assert.deepStrictEqual(set({ a: 'a', b: { c: 'd' } }), { a: 'a', b: { c: 'd' } });
		});

		it('should set non-plain objects', async (t: TestContext) =>
		{
			const o = {};

			set(o, 'a.b', new Date());
			const firstDate = o.a.b.getTime();

			await new Promise(resolve => setTimeout(resolve, 10));

			set(o, 'a.b', new Date());
			const secondDate = o.a.b.getTime();

			t.assert.notStrictEqual(firstDate, secondDate);
		});
	});

	describe('escaping', () =>
	{
		it('should not split escaped dots', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a\\.b.c.d.e', 'c');
			t.assert.strictEqual(o['a.b'].c.d.e, 'c');
		});

		it('should work with multiple escaped dots', (t: TestContext) =>
		{
			const obj1 = {};
			set(obj1, 'e\\.f\\.g', 1);
			t.assert.strictEqual(obj1['e.f.g'], 1);

			const obj2 = {};
			set(obj2, 'e\\.f.g\\.h\\.i.j', 1);
			t.assert.deepStrictEqual(obj2, { 'e.f': { 'g.h.i': { j: 1 } } });
		});

		it('should work with multiple escaped dots', (t: TestContext) =>
		{
			const obj1 = {};
			const key = Symbol('key');
			set(obj1, [key, 'e.f', 'g'], 1);
			t.assert.strictEqual(obj1[key]['e.f'].g, 1);

			const obj2 = {};
			set(obj2, 'e\\.f.g\\.h\\.i.j', 1);
			t.assert.deepStrictEqual(obj2, { 'e.f': { 'g.h.i': { j: 1 } } });
		});
	});

	describe.skip('options.merge', () =>
	{
		it('should merge an existing value with the given value', (t: TestContext) =>
		{
			const o = { a: { b: { c: 'd' } } };
			set(o, 'a.b', { y: 'z' }, { merge: true });
			t.assert.deepStrictEqual(o.a.b, { c: 'd', y: 'z' });

			const obj = { foo: { bar: { baz: 'qux' } } };
			set(obj, 'foo.bar.fez', 'zzz', { merge: true });
			t.assert.deepStrictEqual(obj, { foo: { bar: { baz: 'qux', fez: 'zzz' } } });
		});

		it('should update an object by merging values', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a', { b: 'c' });
			set(o, 'a', { c: 'd' }, { merge: true });
			t.assert.deepStrictEqual(o, { a: { b: 'c', c: 'd' } });
			set(o, 'a', 'b');
			t.assert.strictEqual(o.a, 'b');
		});
	});

	describe('options.preservePaths', () =>
	{
		it('should split properties with a forward slash when preservePaths is false', (t: TestContext) =>
		{
			const obj = {};
			set(obj, 'https://github.com', true, { preservePaths: false });

			t.assert.deepStrictEqual(obj, { 'https://github': { com: true } });
		});

		it.skip('should not split properties with a forward slash', (t: TestContext) =>
		{
			const obj = {};
			set(obj, 'foo/bar/baz.md', 'c');
			t.assert.strictEqual(obj['foo/bar/baz.md'], 'c');
		});
	});

	describe.skip('options.split', () =>
	{
		const keep = (value, state) =>
		{
			return value !== '"' && value !== '\'';
		};

		const options = {
			split(prop)
			{
				return split(prop, { separator: '.', brackets: true, quotes: true, keep });
			},
		};

		it('should use simple String.split() when options.split is not defined', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a."b.c.d".e', 'c');
			t.assert.strictEqual(o.a['"b'].c['d"'].e, 'c');
		});

		it('should take a custom separator', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a/b/c/d/e', 'c', { separator: '/' });
			t.assert.strictEqual(o.a.b.c.d.e, 'c');
		});

		it('should use a custom function to not split inside double quotes', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a."b.c.d".e', 'c', options);
			t.assert.strictEqual(o.a['b.c.d'].e, 'c');
		});

		it('should use a custom function to not split inside single quotes', (t: TestContext) =>
		{
			const o = {};
			set(o, "a.'b.c.d'.e", 'c', options);
			t.assert.strictEqual(o.a['b.c.d'].e, 'c');
		});

		it('should use a custom function to not split inside square brackets', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.[b.c.d].e', 'c', options);
			t.assert.strictEqual(o.a['[b.c.d]'].e, 'c');
		});

		it('should use a custom function to not split inside parens', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.(b.c.d).e', 'c', options);
			t.assert.strictEqual(o.a['(b.c.d)'].e, 'c');
		});

		it('should use a custom function to not split inside angle brackets', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.<b.c.d>.e', 'c', options);
			t.assert.strictEqual(o.a['<b.c.d>'].e, 'c');
		});

		it('should use a custom function to not split inside curly braces', (t: TestContext) =>
		{
			const o = {};
			set(o, 'a.{b.c.d }.e', 'c', options);
			t.assert.strictEqual(o.a['{b.c.d }'].e, 'c');
		});
	});
});

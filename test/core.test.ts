/// <reference types="node" />
/**
 * Created by User on 2020/1/12.
 */

import { describe, it, type TestContext } from 'node:test';
import _get, { Options } from 'get-value';
import _set from 'set-value';
import _has from 'has-value';
import _unset from "../lib/core/unset";
import { p, b } from '../lib/util';
import { readDeepFixture } from './fixtures/read-deep';

let testData = readDeepFixture();

// @ts-ignore
describe(`check core function support input array paths`, () =>
{
	it(`get`, (t: TestContext) =>
	{

		let actual = _get(testData, p('a.b.c.arr.0') as any);
		let expected = {
			d: {
				e: { arr: [{ f: true }, { f: true }] },
			},
			x: true,
		};

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);
	});

	it(`set`, (t: TestContext) =>
	{

		let expected = 999;

		// @ts-ignore
		_set(testData, p('a.b.c.arr.0'), expected)

		let actual = _get(testData, p('a.b.c.arr.0') as any);

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);
	});

	it(`has`, (t: TestContext) =>
	{
		// @ts-ignore
		t.assert.ok(_has(testData, p('a.b.c.arr.0')));
		// @ts-ignore
		t.assert.ok(!_has(testData, p('a.b.c.arr.99')));

	});

	it(`unset`, (t: TestContext) =>
	{
		let paths = p('a.b.c.arr.2');

		t.assert.ok(_has(testData, paths as any));

		t.assert.ok(_unset(testData, paths as any));

		t.assert.ok(!_has(testData, paths as any));

	});

})

// @ts-ignore
describe(`check core function support escape path`, () =>
{

	it(`get`, (t: TestContext) =>
	{

		let actual = _get(testData, 'a.b\\.c.arr.0');
		let expected = {
			d: {
				e: { arr: [{ f: true }, { f: true }] },
			},
			y: true,
		};

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);
	});

	it(`set`, (t: TestContext) =>
	{
		let paths = 'a.b\\.c.arr.0';

		let expected = 999;

		// @ts-ignore
		_set(testData, paths, expected)

		let actual = _get(testData, paths);

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);
	});

	it(`has`, (t: TestContext) =>
	{
		// @ts-ignore
		t.assert.ok(_has(testData, 'a.b\\.c.arr.0'));
		// @ts-ignore
		t.assert.ok(!_has(testData, 'a.b\\.c.arr.99'));

	});

	it(`unset`, (t: TestContext) =>
	{
		let paths = 'a.b\\.c.arr.2';

		//console.dir(p(paths))

		t.assert.ok(_has(testData, paths as any));

		t.assert.deepStrictEqual(_get(testData, paths as any), {
				d: {
					e: { arr: [{ f: false }, { f: false }] },
				},
				y: true,
			},
		);

		t.assert.ok(_unset(testData, paths as any));

		t.assert.ok(!_has(testData, paths as any));

	});

})

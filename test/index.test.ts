/// <reference types="node" />
/**
 * Created by User on 2020/1/12.
 */

import { describe, it, type TestContext } from 'node:test';
import { get } from '..';
import { readDeepFixture } from './fixtures/read-deep';

let testData = readDeepFixture();

describe(`test deep.json`, () =>
{
	// @ts-ignore
	it(`get a.b.c.arr.*.d`, (t: TestContext) =>
	{

		let actual = get(testData, 'a.b.c.arr.*.d');
		let expected = [
			{
				e: { arr: [{ f: true }, { f: true }] },
			},
			{
				e: { arr: [{ f: false }, { f: false }] },
			},
			{
				e: { arr: [{ f: false }, { f: false }] },
			},
		];

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);

	});

	// @ts-ignore
	it(`get a.b.c.arr.0.d`, async (t: TestContext) =>
	{

		let actual = get(testData, 'a.b.c.arr.0.d');
		let expected = {
			e: { arr: [{ f: true }, { f: true }] },
		};

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);

	});

	// @ts-ignore
	it(`get a.b\\.c.arr.2`, async (t: TestContext) =>
	{

		let actual = get(testData, 'a.b\\.c.arr.2');
		let expected = {
			d: {
				e: { arr: [{ f: false }, { f: false }] },
			},
			y: true,
		};

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);

	});

	// @ts-ignore
	it(`get a.b\\\.c.arr.2`, async (t: TestContext) =>
	{

		let actual = get(testData, 'a.b\\\.c.arr.2');
		let expected = {
			d: {
				e: { arr: [{ f: false }, { f: false }] },
			},
			y: true,
		};

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);

	});

	// @ts-ignore
	it(`get a.b\\\\.c.arr.2`, async (t: TestContext) =>
	{

		let actual = get(testData, 'a.b\\\\.c.arr.2');
		let expected = {
			d: {
				e: { arr: [{ f: false }, { f: false }] },
			},
			z: true,
		};

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);

	});

	// @ts-ignore
	it(`get a.b\\\\\\.c.arr.2`, async (t: TestContext) =>
	{

		let actual = get(testData, 'a.b\\\\\\.c.arr.2');
		let expected = {
			d: {
				e: { arr: [{ f: false }, { f: false }] },
			},
			w: true,
		};

		t.assert.deepStrictEqual(actual, expected);
		t.assert.snapshot(actual);

	});

});

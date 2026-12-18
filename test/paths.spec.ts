/// <reference types="node" />
import { describe, test, type TestContext } from 'node:test';
import { p } from '../lib/util';

describe(`check supported path`, () =>
{

	test(`symbol`, (t: TestContext) =>
	{
		const key = Symbol('foo');

		let actual = p(key);
		let expected = [key];

		t.assert.deepStrictEqual(actual, expected);
		//expect(actual).toBeInstanceOf(Date);
		t.assert.snapshot(actual);

	});

	test(`array`, (t: TestContext) =>
	{
		const key = ['b', 'c', 'd'];

		let actual = p(key);
		let expected = ['b', 'c', 'd'];

		t.assert.deepStrictEqual(actual, expected);
		//expect(actual).toBeInstanceOf(Date);
		t.assert.snapshot(actual);

	});

	test(`b.c.d`, (t: TestContext) =>
	{
		const key = 'b.c.d';

		let actual = p(key);
		let expected = ['b', 'c', 'd'];

		t.assert.deepStrictEqual(actual, expected);
		//expect(actual).toBeInstanceOf(Date);
		t.assert.snapshot(actual);

	});

	test(`allow keys to be whitespace`, (t: TestContext) =>
	{
		const key = 'a. .a';

		let actual = p(key);
		let expected = ['a', ' ', 'a'];

		t.assert.deepStrictEqual(actual, expected);
		//expect(actual).toBeInstanceOf(Date);
		t.assert.snapshot(actual);

	});

	test(`a\\.b.c.d.e`, (t: TestContext) =>
	{
		const key = 'a\\.b.c.d.e';

		let actual = p(key);
		let expected = [
			"a.b",
			"c",
			"d",
			"e"
		];

		t.assert.deepStrictEqual(actual, expected);
		//expect(actual).toBeInstanceOf(Date);
		t.assert.snapshot(actual);

	});

	test(`e\\.f\\.g`, (t: TestContext) =>
	{
		const key = 'e\\.f\\.g';

		let actual = p(key);
		let expected = [
			"e.f.g"
		];

		t.assert.deepStrictEqual(actual, expected);
		//expect(actual).toBeInstanceOf(Date);
		t.assert.snapshot(actual);

	});

	test(`a.{b.c}.{d.e}`, (t: TestContext) =>
	{
		const key = 'a.{b.c}.{d.e}';

		let actual = p(key);
		let expected = [ 'a', '{b', 'c}', '{d', 'e}' ];

		t.assert.deepStrictEqual(actual, expected);
		//expect(actual).toBeInstanceOf(Date);
		t.assert.snapshot(actual);

	});

})

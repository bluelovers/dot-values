/// <reference types="node" />
/**
 * Created by User on 2020/1/12.
 */

import { describe, it, type TestContext } from 'node:test';
import { b } from '../lib/util';
import { readDeepFixture } from './fixtures/read-deep';

let testData = readDeepFixture();

describe(`util`, () =>
{
	// @ts-ignore
	it(`b:boolean`, (t: TestContext) =>
	{

		t.assert.ok(!b([
			true,
			false,
		]));

		t.assert.ok(b([
			true,
			true,
		]));

		t.assert.ok(!b([
			false,
			false,
		]));

	});
});

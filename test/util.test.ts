/**
 * Created by User on 2020/1/12.
 */

import { b } from '../lib/util';
import { readDeepFixture } from './fixtures/read-deep';

let testData = readDeepFixture();

describe(`util`, () =>
{
	// @ts-ignore
	it(`b:boolean`, function ()
	{

		expect(b([
			true,
			false,
		])).toBeFalsy();

		expect(b([
			true,
			true,
		])).toBeTruthy();

		expect(b([
			false,
			false,
		])).toBeFalsy();

	});
});

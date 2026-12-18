
import { readJSONSync } from '@bluelovers/fs-json';
import { join } from 'upath2';
import { __TEST_FIXTURES } from '../__root';

export function readDeepFixture(): typeof import('./deep.json')
{
	return readJSONSync(join(__TEST_FIXTURES, 'deep.json'));
}

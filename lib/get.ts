import { r, IInputPaths } from './util';
import _get from 'get-value';

/**
 * Read the value at `paths` from `target`;
 * `*` segments expand to every key at that level and collect the results.
 *
 * @param target - object to read from
 * @param paths - dot-joined string or array of keys, see {@link IInputPaths}
 * @param defaultValue - value returned when the path does not resolve
 * @returns the resolved value, or an array of values when `paths` contains `*`
 *
 * @example
 * ```js
 * const _ = require('dot-values2')
 *
 * const obj = {
 * 	header: { content_type: 'application/json' },
 * 	body: { parts: [{ content: '...' }, { content: '!!!' }] },
 * }
 *
 * _.get(obj, 'header.content_type')
 * // "application/json"
 *
 * _.get(obj, 'body.parts.*.content')
 * // ['...', '!!!']
 *
 * _.get(obj, ['body', 'parts', 1, 'content'])
 * // "..."
 *
 * _.get(obj, 'body.missing', 'fallback')
 * // "fallback"
 * ```
 */
export function get<T, D = T>(target: object, paths: IInputPaths, defaultValue?: D): T | D | (T | D)[]
{
	return r(_get, target, paths, { default: defaultValue })
}

export default get

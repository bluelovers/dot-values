import { b, r, IInputPaths } from './util';
import _has from "has-value";

/**
 * Check that every path resolved from `paths` exists;
 * with `*` segments, all matched items must have the attribute.
 *
 * @param target - object to inspect
 * @param paths - dot-joined string or array of keys, see {@link IInputPaths}
 * @returns whether all resolved paths exist
 *
 * @example
 * ```js
 * const _ = require('dot-values2')
 *
 * const obj = { parts: [{ content: 'a', featured: true }, { content: 'b' }] }
 *
 * _.has(obj, 'parts.0.featured')
 * // true
 *
 * _.has(obj, 'parts.*.featured')
 * // false — only true if all items have the attribute
 *
 * _.has(obj, ['parts', '*', 'content'])
 * // true
 * ```
 */
export function has(target: object, paths: IInputPaths): boolean
{
	return b(
		r(_has, target, paths),
	)
}

export default has

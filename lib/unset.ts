import { b, r, IInputPaths } from './util';
//import _unset from "unset-value";
import _unset from "./core/unset";

/**
 * Remove the value at `paths`, mutating `target` in place.
 *
 * @param target - object to mutate
 * @param paths - dot-joined string or array of keys, see {@link IInputPaths}
 * @returns whether the removal succeeded
 *
 * @example
 * ```js
 * const _ = require('dot-values2')
 *
 * const obj = { parts: [{ content: 'a', featured: true }] }
 *
 * _.unset(obj, 'parts.0.featured')
 * // the first part no longer has featured
 *
 * _.unset(obj, ['parts', 0, 'content'])
 * // the first part no longer has content
 * ```
 */
export function unset(target: object, paths: IInputPaths): boolean
{
	return b(
		r(_unset, target, paths),
	)
}

export default unset

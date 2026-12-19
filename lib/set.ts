import { r, IInputPaths } from './util';
import _set from 'set-value';
import { ITSKeys } from 'ts-type/lib/type/base';

/**
 * Set `value` at `paths`, mutating `target` in place and returning it;
 * `*` segments set the value on every matched item.
 *
 * @param target - object to mutate
 * @param paths - dot-joined string or array of keys, see {@link IInputPaths}
 * @param value - value to assign at `paths`
 * @param options - passed through to set-value
 * @returns the mutated `target`
 *
 * @example
 * ```js
 * const _ = require('dot-values2')
 *
 * const obj = { parts: [{ content: 'a' }, { content: 'b' }] }
 *
 * _.set(obj, 'parts.*.bool', true)
 * // every part now has bool: true
 *
 * _.set(obj, ['parts', 0, 'featured'], true)
 * // the first part now has featured: true
 * ```
 */
export function set<T, D>(target: T, paths: IInputPaths, value: D, options?: _set.Options): T
export function set<T, K extends keyof T, D extends T[K]>(target: T, paths: K, value: D, options?: _set.Options): T
export function set<T, D>(target: T, paths: IInputPaths, value: D, options?: _set.Options): T
{
	r(_set, target, paths, value)
	return target
}

export default set

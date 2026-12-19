"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.has = has;
const tslib_1 = require("tslib");
const util_1 = require("./util");
const has_value_1 = tslib_1.__importDefault(require("has-value"));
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
function has(target, paths) {
    return (0, util_1.b)((0, util_1.r)(has_value_1.default, target, paths));
}
exports.default = has;
//# sourceMappingURL=has.js.map
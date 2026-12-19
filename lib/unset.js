"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unset = unset;
const tslib_1 = require("tslib");
const util_1 = require("./util");
//import _unset from "unset-value";
const unset_1 = tslib_1.__importDefault(require("./core/unset"));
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
function unset(target, paths) {
    return (0, util_1.b)((0, util_1.r)(unset_1.default, target, paths));
}
exports.default = unset;
//# sourceMappingURL=unset.js.map
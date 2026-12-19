"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.get = get;
const tslib_1 = require("tslib");
const util_1 = require("./util");
const get_value_1 = tslib_1.__importDefault(require("get-value"));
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
function get(target, paths, defaultValue) {
    return (0, util_1.r)(get_value_1.default, target, paths, { default: defaultValue });
}
exports.default = get;
//# sourceMappingURL=get.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.r = r;
exports.r0 = r0;
exports.ObjectKeysExtra = ObjectKeysExtra;
exports.p = p;
exports.p0 = p0;
exports.p1 = p1;
exports.b = b;
exports.b_some = b_some;
const tslib_1 = require("tslib");
/// <reference path="../module.d.ts" />
const get_value_1 = tslib_1.__importDefault(require("get-value"));
// @ts-ignore
const escape_split_1 = tslib_1.__importDefault(require("escape-split"));
const SymStar = Symbol('*');
const splitSpecific = (0, escape_split_1.default)({ delimiter: '.', escaper: '\\' });
function r(fn, target, paths, extra, result) {
    paths = p(paths);
    return r0(fn, target, paths, extra, result);
}
function r0(fn, target, paths, extra, result) {
    let symIndex = paths.indexOf(SymStar);
    if (symIndex < 0) {
        // @ts-ignore
        let value = fn(target, paths, extra);
        if (typeof result != 'undefined') {
            result.push(value);
        }
        return value;
    }
    result = result || [];
    if (symIndex === 0) {
        let keys = ObjectKeysExtra(target, {
            //nonEnumerable: true,
            symbol: true,
        });
        paths.shift();
        for (let k of keys) {
            r0(fn, target, [k, ...paths], extra, result);
        }
        return result;
    }
    else {
        let p1 = paths.slice(0, symIndex);
        let o = (0, get_value_1.default)(target, p1);
        let p2 = paths.slice(symIndex);
        return r0(fn, o, p2, extra, result);
    }
}
function ObjectKeysExtra(obj, options = {}) {
    let keys = options.nonEnumerable ?
        Object.getOwnPropertyNames(obj)
        : Object.keys(obj);
    if (options.symbol) {
        keys.push(...Object.getOwnPropertySymbols(obj));
    }
    return keys;
}
/**
 * handle input to paths
 *
 * @param {string | ITSKeys[]} paths
 * @returns {ITSKeys[]}
 */
function p(paths) {
    return p1(p0(paths));
}
function p0(paths) {
    if (Array.isArray(paths))
        return paths.slice();
    if (typeof paths === 'symbol')
        return [paths];
    return splitSpecific(paths);
}
function p1(paths) {
    return paths
        .map(v => {
        if (v === '*') {
            return SymStar;
        }
        else if (v === '\\*') {
            v = '*';
        }
        return v;
    });
}
/**
 * check all value is true
 *
 * @param {boolean | boolean[]} result
 * @returns {boolean}
 */
function b(result) {
    return Array.isArray(result)
        ? result.every(boolean => !!boolean)
        : result;
}
function b_some(result) {
    return Array.isArray(result)
        ? result.some(boolean => !!boolean)
        : result;
}
//# sourceMappingURL=util.js.map
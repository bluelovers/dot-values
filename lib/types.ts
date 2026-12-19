import { ITSKeys } from 'ts-type/lib/type/base';

/**
 * Raw path input before normalization: a dot-joined string, a single symbol, or a pre-split key array.
 */
export type IPathsInput = string | symbol | ITSKeys[];

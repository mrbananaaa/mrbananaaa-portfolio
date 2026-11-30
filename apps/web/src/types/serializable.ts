/**
 * Represents a JSON-compatible primitive value.
 */
type JsonPrimitive = string | number | boolean | null;

/**
 * Represents any value that can be safely represented as JSON.
 *
 * Supports primitives, arrays, and objects containing other JSON values.
 */
export type JsonValue =
	| JsonPrimitive
	| JsonValue[]
	| { [key: string]: JsonValue };

/**
 * Recursively maps a type to its JSON-compatible equivalent.
 *
 * This helper is useful when working with data received from APIs whose
 * generated types contain `unknown` index signatures. Those signatures
 * can prevent TanStack Start from proving that a server function's return
 * value is serializable.
 *
 * `unknown` is replaced with `JsonValue`, while primitives, arrays, and
 * object properties are recursively preserved.
 *
 * This is a compile-time type transformation only. It does not validate
 * or convert values at runtime, so it should only be used when the data
 * is already known to originate from a JSON-compatible source.
 *
 * @example
 * ```ts
 * type ApiResponse = {
 *     id: string;
 *     metadata: {
 *         [key: string]: unknown;
 *     };
 * };
 *
 * type SerializableResponse = Serializable<ApiResponse>;
 * ```
 */
export type Serializable<T> = unknown extends T
	? JsonValue
	: T extends JsonPrimitive
		? T
		: T extends readonly (infer U)[]
			? Serializable<U>[]
			: T extends object
				? { [K in keyof T]: Serializable<T[K]> }
				: never;

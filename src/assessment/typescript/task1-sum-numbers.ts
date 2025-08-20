/**
 * TASK 1: Generic Sum Function with Callback Extractor
 *
 * Create a generic function `sumNumbers` that can sum values from any type of data
 * (primitives or objects) using a callback function to specify which fields to sum.
 *
 * Function Signatures Required:
 * 1. sumNumbers(numbers: number[]): number - sums array of numbers
 * 2. sumNumbers(numbers: readonly number[]): number - handles readonly arrays
 * 3. sumNumbers(...numbers: number[]): number - accepts rest parameters
 * 4. sumNumbers<T>(items: T[], extractor: (item: T) => number): number - generic with callback
 * 5. sumNumbers<T>(items: readonly T[], extractor: (item: T) => number): number - readonly generic
 *
 * Generic Requirements:
 * - Accept any primitive or object type as first argument (array)
 * - Second argument should be a callback function that tells the function which fields to sum
 * - Callback should receive an item and return a number to be summed
 * - Must work with complex nested objects and primitive transformations
 *
 * Advanced Requirements:
 * - Use proper TypeScript generics with constraints
 * - Implement function overloads for all signature variants
 * - Handle edge cases: empty arrays, invalid extractor results
 * - Throw custom errors for non-finite numbers from extractor
 * - Use strict TypeScript typing with proper generic constraints
 * - Return type should be narrowed based on input (never return NaN)
 *
 * Usage Examples:
 * - sumNumbers([1, 2, 3]) // Simple array: 6
 * - sumNumbers(1, 2, 3) // Rest params: 6
 * - sumNumbers(products, p => p.price) // Objects: sum of prices
 * - sumNumbers(users, u => u.profile.score) // Nested objects: sum of scores
 * - sumNumbers(strings, s => parseInt(s)) // Transform primitives: parse and sum
 *
 */

// TODO: Implement the sumNumbers function here
export function sumNumbers() {
  // Your implementation here
}

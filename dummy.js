import { generateId, sleep, debounce, Counter } from './dummy.js';

/**
 * dummy.js
 *
 * Small collection of dummy utilities to exercise the repo.
 * Exported as named exports and a default aggregate.
 */

/**
 * Generate a short random alphanumeric id.
 * @param {number} length
 * @returns {string}
 */
export function generateId(length = 8) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let out = '';
    for (let i = 0; i < length; i++) {
        out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
}

/**
 * Simple async sleep
 * @param {number} ms
 * @returns {Promise<void>}
 */
export function sleep(ms = 100) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Very small debounce implementation
 * @param {Function} fn
 * @param {number} wait
 * @returns {Function}
 */
export function debounce(fn, wait = 100) {
    let timer = null;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), wait);
    };
}

/**
 * Tiny in-memory counter class for demos/tests
 */
export class Counter {
    constructor(start = 0) {
        this.value = start;
        this.id = generateId(6);
    }

    increment(by = 1) {
        this.value += by;
        return this.value;
    }

    decrement(by = 1) {
        this.value -= by;
        return this.value;
    }

    reset(to = 0) {
        this.value = to;
        return this.value;
    }

    toString() {
        return `Counter(${this.id}): ${this.value}`;
    }
}

export default {
    generateId,
    sleep,
    debounce,
    Counter,
};

/*
Example usage (uncomment to try):


console.log('id:', generateId(10));
await sleep(50);
const c = new Counter(5);
c.increment();
console.log(String(c));
*/
import {expect, test} from "bun:test";
import { maxOperations } from ".";

test("[3,2,1,4,5]", () => {
    expect(maxOperations([3,2,1,4,5])).toBe(2);
})

test("[1,5,3,3,4,1,3,2,2,3]", () => {
    expect(maxOperations([1,5,3,3,4,1,3,2,2,3])).toBe(2);
})

test("[5,3]", () => {
    expect(maxOperations([5,3])).toBe(1);
})

test("[1,1,1,1,1,1]", () => {
    expect(maxOperations([1,1,1,1,1,1])).toBe(3);
})


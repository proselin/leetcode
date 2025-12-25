import { bestRotation } from "./index";
import { expect, test } from "bun:test";
import {dataSet} from "./data-set.spec.ts";


for (let i of dataSet){
    test(`${i[0]}`, () => {
        expect(bestRotation(i![0]!)).toBe(i[1]!);
    })
}
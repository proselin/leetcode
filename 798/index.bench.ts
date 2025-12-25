import { bench, run  } from "mitata";
import {bestRotation} from "./index.ts";
import {dataSet} from "./data-set.spec.ts";

bench(" Large Set", () => {
    bestRotation(dataSet[2]![0]!)
})

run()
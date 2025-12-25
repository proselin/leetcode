import { test, expect, beforeAll } from "bun:test";
import { Database } from "bun:sqlite";

let db: Database
const dataSet = [
    {
        seedFile: 'seed.sql',
        testFile: 'test.sql'
    }
]

for (let i of dataSet) {
    test("185", async () => {
        db = new Database(":memory:");
        const sqlScript = await Bun.file(i.seedFile).text();
        db.run(sqlScript);
        const results = db.query(await Bun.file(i.testFile).text())
        console.table(results);
    })
}


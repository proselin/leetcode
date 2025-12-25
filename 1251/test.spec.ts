import { test, expect, beforeAll } from "bun:test";
import { Database } from "bun:sqlite";

let db: Database

beforeAll(async () => {
    db = new Database(":memory:");
    const sqlScript = await Bun.file("seed.sql").text();
    db.run(sqlScript);
})

test("1251", async () => {
    const results = db.query(await Bun.file("test.sql").text())
    console.table(results);
})
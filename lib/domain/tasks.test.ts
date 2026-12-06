import assert from "node:assert/strict";
import test from "node:test";

import { filterTasks } from "./tasks.ts";
import type { Task } from "../types.ts";

const tasks = [
  {
    id: "t1",
    projectSlug: "gitmerit",
    category: "bug",
    difficulty: "beginner",
    status: "open",
  },
  {
    id: "t2",
    projectSlug: "lumen-pdf",
    category: "feature",
    difficulty: "advanced",
    status: "in_review",
  },
  {
    id: "t3",
    projectSlug: "gitmerit",
    category: "security",
    difficulty: "advanced",
    status: "completed",
  },
] as Task[];

const base = {
  project: "all",
  category: "all",
  difficulty: "all",
  status: "all",
} as const;

test("returns every task when filters are open", () => {
  assert.equal(filterTasks(tasks, base).length, 3);
});

test("filters by project, category, difficulty and status", () => {
  assert.deepEqual(
    filterTasks(tasks, { ...base, project: "gitmerit" }).map((task) => task.id),
    ["t1", "t3"],
  );
  assert.deepEqual(
    filterTasks(tasks, { ...base, category: "feature" }).map((task) => task.id),
    ["t2"],
  );
  assert.deepEqual(
    filterTasks(tasks, { ...base, difficulty: "advanced" }).map((task) => task.id),
    ["t2", "t3"],
  );
  assert.deepEqual(
    filterTasks(tasks, { ...base, status: "open" }).map((task) => task.id),
    ["t1"],
  );
});

test("combines filters and supports empty results", () => {
  assert.deepEqual(
    filterTasks(tasks, {
      ...base,
      project: "lumen-pdf",
      category: "security",
    }),
    [],
  );
});
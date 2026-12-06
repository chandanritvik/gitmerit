import type { FilterState, Task } from "../types";

export function filterTasks(tasks: readonly Task[], filters: FilterState): Task[] {
  return tasks.filter((task) => {
    if (filters.project !== "all" && task.projectSlug !== filters.project) return false;
    if (filters.category !== "all" && task.category !== filters.category) return false;
    if (filters.difficulty !== "all" && task.difficulty !== filters.difficulty) return false;
    if (filters.status !== "all" && task.status !== filters.status) return false;
    return true;
  });
}
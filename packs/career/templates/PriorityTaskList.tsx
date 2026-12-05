"use client";

import { useState, type FormEvent } from "react";
import {
  Briefcase,
  CalendarBlank,
  Check,
  CheckCircle,
  Flag,
  Funnel,
  ListChecks,
  MagnifyingGlass,
  Plus,
  Tag,
  Trash,
} from "@phosphor-icons/react";

export type TaskPriority = "P1" | "P2" | "P3";
export type TaskBucket = "Today" | "Hiring" | "Project";

export interface CareerTask {
  id: string;
  title: string;
  bucket: TaskBucket;
  priority: TaskPriority;
  dueLabel: string;
  tag: string;
  completed: boolean;
}

export interface PriorityTaskListProps {
  initialTasks?: readonly CareerTask[];
  heading?: string;
  onTasksChange?: (tasks: CareerTask[]) => void;
}

const DEFAULT_TASKS: readonly CareerTask[] = [
  {
    id: "tsk-1",
    title: "Send updated systems portfolio to Kestrel Labs hiring lead",
    bucket: "Hiring",
    priority: "P1",
    dueLabel: "Today · 14:00",
    tag: "Final Loop",
    completed: false,
  },
  {
    id: "tsk-2",
    title: "Review accessibility checklist for Northstar design task",
    bucket: "Today",
    priority: "P1",
    dueLabel: "Today · 16:30",
    tag: "Prep",
    completed: false,
  },
  {
    id: "tsk-3",
    title: "Summarize compensation benchmarks for Arbor Robotics offer",
    bucket: "Hiring",
    priority: "P2",
    dueLabel: "Tomorrow",
    tag: "Negotiation",
    completed: false,
  },
  {
    id: "tsk-4",
    title: "Refine weekly case-study draft and publish metrics appendix",
    bucket: "Project",
    priority: "P3",
    dueLabel: "Dec 08",
    tag: "Portfolio",
    completed: true,
  },
];

const FILTERS = ["All", "Today", "Hiring", "Completed"] as const;
type FilterMode = (typeof FILTERS)[number];

/**
 * Interactive Career priority checklist combining warm-paper task rows,
 * tactile P1-P3 quick capture, animated spring checkboxes (.cr-checkbox-pop),
 * category filter pills (.cr-filter-pill), and an undo status toast (.cr-toast-up).
 */
export function PriorityTaskList({
  initialTasks = DEFAULT_TASKS,
  heading = "Priority Tasks & Interview Prep",
  onTasksChange,
}: PriorityTaskListProps) {
  const [tasks, setTasks] = useState<CareerTask[]>(() => [...initialTasks]);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftPriority, setDraftPriority] = useState<TaskPriority>("P1");
  const [draftBucket, setDraftBucket] = useState<TaskBucket>("Today");
  const [filter, setFilter] = useState<FilterMode>("All");
  const [search, setSearch] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [justCompletedId, setJustCompletedId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; undoId?: string } | null>(null);

  const completedCount = tasks.filter((item) => item.completed).length;
  const completionPct = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const visibleTasks = tasks.filter((item) => {
    if (filter === "Today" && (item.bucket !== "Today" || item.completed)) return false;
    if (filter === "Hiring" && item.bucket !== "Hiring") return false;
    if (filter === "Completed" && !item.completed) return false;
    if (
      search.trim() &&
      !`${item.title} ${item.tag} ${item.priority}`.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  function commitTasks(next: CareerTask[]) {
    setTasks(next);
    onTasksChange?.(next);
  }

  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = draftTitle.trim();
    if (!clean) {
      setFormError("Enter a short task title before adding it to your list.");
      return;
    }
    setFormError(null);
    const created: CareerTask = {
      id: `tsk-${Date.now()}`,
      title: clean,
      bucket: draftBucket,
      priority: draftPriority,
      dueLabel: draftBucket === "Today" ? "Today" : "This week",
      tag: draftBucket === "Hiring" ? "Pipeline" : "Focus",
      completed: false,
    };
    commitTasks([created, ...tasks]);
    setDraftTitle("");
    setToast({ message: `Added "${clean}" (${draftPriority}).` });
  }

  function handleToggle(id: string) {
    const target = tasks.find((item) => item.id === id);
    if (!target) return;
    const nextDone = !target.completed;
    const next = tasks.map((item) =>
      item.id === id ? { ...item, completed: nextDone } : item,
    );
    commitTasks(next);
    if (nextDone) {
      setJustCompletedId(id);
      setToast({ message: `Completed "${target.title}".`, undoId: id });
    } else {
      setJustCompletedId(null);
      setToast(null);
    }
  }

  function handleDelete(id: string) {
    commitTasks(tasks.filter((item) => item.id !== id));
  }

  function priorityPillClass(priority: TaskPriority): string {
    if (priority === "P1") {
      return "border-[var(--cr-accent-border)] bg-[var(--cr-accent-wash)] text-[var(--cr-accent-ink)]";
    }
    if (priority === "P2") {
      return "border-[var(--cr-warning-border)] bg-[var(--cr-warning-wash)] text-[var(--cr-warning)]";
    }
    return "border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)]";
  }

  return (
    <section
      aria-label={heading}
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--cr-shadow-card)]"
    >
      {/* Header & Completion Bar */}
      <div className="space-y-3 border-b border-[var(--border)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2">
            <ListChecks className="h-4 w-4 text-[var(--primary)]" weight="bold" aria-hidden="true" />
            <h2 className="text-sm font-bold tracking-tight text-[var(--foreground)] sm:text-base">
              {heading}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cr-highlight-border)] bg-[var(--cr-highlight-wash)] px-2.5 py-0.5 font-mono text-[11px] font-semibold cr-tabular text-[var(--cr-highlight-ink)]">
            <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />
            {completedCount}/{tasks.length} done ({completionPct}%)
          </span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--secondary)]">
          <div
            style={{ width: `${completionPct}%` }}
            className="h-full rounded-full bg-[var(--highlight)] transition-[width] duration-300"
          />
        </div>

        {/* Quick Capture Form */}
        <form onSubmit={handleAddTask} className="space-y-2 pt-1" noValidate>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              aria-label="New task title"
              aria-invalid={formError ? "true" : undefined}
              value={draftTitle}
              onChange={(event) => {
                setDraftTitle(event.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="Capture a task, interview prep step, or follow-up..."
              className={`min-w-0 flex-1 rounded-[var(--radius-sm)] border px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none ${
                formError
                  ? "border-[var(--destructive)] bg-[var(--cr-destructive-wash)]"
                  : "border-[var(--border)] bg-[var(--background)]"
              }`}
            />

            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] p-0.5">
                {(["P1", "P2", "P3"] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={draftPriority === level}
                    onClick={() => setDraftPriority(level)}
                    className={`rounded-[var(--radius-xs)] px-2 py-1 font-mono text-[10.5px] font-semibold cr-tabular transition-colors ${
                      draftPriority === level
                        ? "bg-[var(--cr-pill-ink)] text-[var(--cr-pill-fg)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>

              <select
                aria-label="Task category"
                value={draftBucket}
                onChange={(event) => setDraftBucket(event.target.value as TaskBucket)}
                className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-2 py-1.5 text-xs text-[var(--foreground)] focus:border-[var(--focus-ring)] focus:outline-none"
              >
                <option value="Today">Today</option>
                <option value="Hiring">Hiring</option>
                <option value="Project">Project</option>
              </select>

              <button
                type="submit"
                className="cr-btn-tactile inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
              >
                <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                <span>Add Task</span>
              </button>
            </div>
          </div>

          {formError && (
            <p role="alert" className="font-mono text-[11px] text-[var(--destructive)]">
              {formError}
            </p>
          )}
        </form>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border)] bg-[var(--secondary)] px-4 py-2.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Task filter">
          <Funnel className="mr-0.5 h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={`rounded-full px-3 py-1 text-xs transition-colors ${
                  active
                    ? "cr-filter-pill bg-[var(--cr-pill-ink)] font-semibold text-[var(--cr-pill-fg)]"
                    : "font-medium text-[var(--muted-foreground)] hover:bg-[var(--card)] hover:text-[var(--foreground)]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="flex min-w-[160px] flex-1 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 sm:max-w-[220px]">
          <MagnifyingGlass className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            aria-label="Filter tasks by keyword"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Filter checklist..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
        </div>
      </div>

      {/* Task Rows or Empty State */}
      {visibleTasks.length === 0 ? (
        <div className="p-8 text-center">
          <div className="mx-auto max-w-xs space-y-2.5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--background)] p-6">
            <p className="text-sm font-semibold text-[var(--foreground)]">
              No tasks match this filter.
            </p>
            <p className="text-xs text-[var(--muted-foreground)]">
              Reset active filters or add a new priority item above.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("All");
                setSearch("");
              }}
              className="cr-btn-pill px-4 py-1.5 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--border)]">
          {visibleTasks.map((task) => {
            const animatePop = justCompletedId === task.id && task.completed;
            return (
              <li
                key={task.id}
                className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[var(--background)] sm:px-5"
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={task.completed}
                  aria-label={
                    task.completed
                      ? `Mark "${task.title}" incomplete`
                      : `Mark "${task.title}" complete`
                  }
                  onClick={() => handleToggle(task.id)}
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    task.completed
                      ? `${animatePop ? "cr-checkbox-pop " : ""}border-[var(--highlight)] bg-[var(--highlight)] text-[var(--highlight-foreground)]`
                      : "border-[var(--cr-border-strong)] bg-[var(--card)] hover:border-[var(--primary)]"
                  }`}
                >
                  {task.completed && <Check className="h-3 w-3" weight="bold" aria-hidden="true" />}
                </button>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <p
                    className={`text-sm font-medium leading-snug ${
                      task.completed
                        ? "line-through text-[var(--muted-foreground)]"
                        : "text-[var(--foreground)]"
                    }`}
                  >
                    {task.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
                    <span
                      className={`inline-flex items-center gap-1 rounded-[var(--radius-xs)] border px-1.5 py-0.5 font-mono text-[10px] font-semibold cr-tabular ${priorityPillClass(task.priority)}`}
                    >
                      <Flag className="h-2.5 w-2.5" weight="fill" aria-hidden="true" />
                      {task.priority}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono cr-tabular">
                      <CalendarBlank className="h-3 w-3" aria-hidden="true" />
                      {task.dueLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      {task.bucket === "Hiring" ? (
                        <Briefcase className="h-3 w-3 text-[var(--cr-highlight-ink)]" aria-hidden="true" />
                      ) : (
                        <Tag className="h-3 w-3" aria-hidden="true" />
                      )}
                      {task.tag}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(task.id)}
                  aria-label={`Remove "${task.title}"`}
                  className="rounded-[var(--radius-sm)] p-1.5 text-[var(--muted-foreground)] hover:bg-[var(--cr-destructive-wash)] hover:text-[var(--destructive)]"
                >
                  <Trash className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Subtle Bottom Action Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="cr-toast-up flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--cr-band-dark)] px-4 py-2.5 text-xs text-[var(--cr-band-dark-ink)] sm:px-5"
        >
          <span className="truncate">{toast.message}</span>
          <div className="flex items-center gap-2">
            {toast.undoId && (
              <button
                type="button"
                onClick={() => handleToggle(toast.undoId!)}
                className="font-mono text-[11px] font-semibold text-[var(--cr-band-dark-mint)] underline"
              >
                Undo
              </button>
            )}
            <button
              type="button"
              onClick={() => setToast(null)}
              className="font-mono text-[11px] text-[var(--cr-band-dark-muted)] hover:text-[var(--cr-band-dark-ink)]"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

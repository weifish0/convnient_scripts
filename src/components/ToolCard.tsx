import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ToolAccent, ToolInfo } from "@/lib/tools";

const accentStyles: Record<
  ToolAccent,
  {
    focus: string;
    hoverBorder: string;
    hoverText: string;
    hoverButton: string;
    shadow: string;
  }
> = {
  indigo: {
    focus: "focus-visible:ring-indigo-500",
    hoverBorder: "group-hover:border-indigo-200 dark:group-hover:border-indigo-400/25",
    hoverText: "group-hover:text-indigo-600 dark:group-hover:text-indigo-300",
    hoverButton: "group-hover:bg-indigo-600 group-hover:text-white",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(79,70,229,0.15)]",
  },
  emerald: {
    focus: "focus-visible:ring-emerald-500",
    hoverBorder: "group-hover:border-emerald-200 dark:group-hover:border-emerald-400/25",
    hoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-300",
    hoverButton: "group-hover:bg-emerald-600 group-hover:text-white",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(16,185,129,0.15)]",
  },
  sky: {
    focus: "focus-visible:ring-sky-500",
    hoverBorder: "group-hover:border-sky-200 dark:group-hover:border-sky-400/25",
    hoverText: "group-hover:text-sky-600 dark:group-hover:text-sky-300",
    hoverButton: "group-hover:bg-sky-600 group-hover:text-white",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(14,165,233,0.15)]",
  },
  amber: {
    focus: "focus-visible:ring-amber-500",
    hoverBorder: "group-hover:border-amber-200 dark:group-hover:border-amber-400/25",
    hoverText: "group-hover:text-amber-600 dark:group-hover:text-amber-300",
    hoverButton: "group-hover:bg-amber-600 group-hover:text-white",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(245,158,11,0.15)]",
  },
  rose: {
    focus: "focus-visible:ring-rose-500",
    hoverBorder: "group-hover:border-rose-200 dark:group-hover:border-rose-400/25",
    hoverText: "group-hover:text-rose-600 dark:group-hover:text-rose-300",
    hoverButton: "group-hover:bg-rose-600 group-hover:text-white",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(244,63,94,0.15)]",
  },
  violet: {
    focus: "focus-visible:ring-violet-500",
    hoverBorder: "group-hover:border-violet-200 dark:group-hover:border-violet-400/25",
    hoverText: "group-hover:text-violet-600 dark:group-hover:text-violet-300",
    hoverButton: "group-hover:bg-violet-600 group-hover:text-white",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(139,92,246,0.15)]",
  },
  cyan: {
    focus: "focus-visible:ring-cyan-500",
    hoverBorder: "group-hover:border-cyan-200 dark:group-hover:border-cyan-400/25",
    hoverText: "group-hover:text-cyan-600 dark:group-hover:text-cyan-300",
    hoverButton: "group-hover:bg-cyan-600 group-hover:text-white",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(6,182,212,0.15)]",
  },
  teal: {
    focus: "focus-visible:ring-teal-500",
    hoverBorder: "group-hover:border-teal-200 dark:group-hover:border-teal-400/25",
    hoverText: "group-hover:text-teal-600 dark:group-hover:text-teal-300",
    hoverButton: "group-hover:bg-teal-600 group-hover:text-white",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(20,184,166,0.15)]",
  },
  slate: {
    focus: "focus-visible:ring-slate-500",
    hoverBorder: "group-hover:border-slate-300 dark:group-hover:border-slate-400/25",
    hoverText: "group-hover:text-slate-950 dark:group-hover:text-white",
    hoverButton: "group-hover:bg-slate-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-slate-950",
    shadow: "dark:group-hover:shadow-[0_8px_32px_0_rgba(148,163,184,0.12)]",
  },
};

export function ToolCard({ tool }: { tool: ToolInfo }) {
  const accent = accentStyles[tool.accent];

  return (
    <Link
      href={tool.href}
      className={cn(
        "block h-full rounded-3xl focus:outline-none focus-visible:ring-2",
        accent.focus,
        "group",
      )}
    >
      <div
        className={cn(
          "h-full min-h-[280px] flex flex-col p-8 rounded-3xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] backdrop-blur-2xl shadow-xl dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] group-hover:bg-white dark:group-hover:bg-white/[0.06] group-hover:shadow-2xl group-hover:-translate-y-1 transition-all duration-700",
          accent.hoverBorder,
          accent.shadow,
        )}
      >
        <h2
          className={cn(
            "text-2xl font-bold text-slate-800 dark:text-slate-100 transition-colors mb-4 flex items-center gap-3",
            accent.hoverText,
          )}
        >
          <span className="text-base min-w-10 h-10 px-2 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-300 group-hover:scale-105 transition-transform">
            {tool.icon}
          </span>
          {tool.title}
        </h2>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light mb-8 flex-grow">
          {tool.description}
        </p>
        <div
          className={cn(
            "w-full py-3 px-4 text-center rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-medium transition-all duration-500 shadow-inner flex items-center justify-center gap-2",
            accent.hoverButton,
          )}
        >
          {tool.actionLabel}
          <ArrowRight className="size-4" />
        </div>
      </div>
    </Link>
  );
}

import Image from "next/image";
import Link from "next/link";
import logo from "@/logo.png";
import { tools } from "@/lib/tools";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <nav className="border-b border-black/5 dark:border-white/10 w-full bg-white/70 dark:bg-black/20 backdrop-blur-xl sticky top-0 z-50 transition-colors duration-500">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="min-w-0 flex items-center gap-5">
          <Link
            href="/"
            className="shrink-0 flex items-center gap-2 font-bold text-lg text-slate-800 dark:text-slate-100 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors drop-shadow-sm dark:drop-shadow-md"
          >
            <Image
              src={logo}
              alt="Convenient Scripts logo"
              width={32}
              height={32}
              className="h-8 w-8 rounded-md object-contain"
              priority
            />
            <span className="hidden sm:inline">Convenient Scripts</span>
          </Link>
          <div className="hidden md:flex min-w-0 gap-4 overflow-x-auto custom-scrollbar pr-2">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="shrink-0 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors drop-shadow-none dark:drop-shadow-sm font-medium tracking-wide"
              >
                {tool.navLabel}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

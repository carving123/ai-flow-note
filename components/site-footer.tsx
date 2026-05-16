import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-sky-200 bg-white/70">
      <div className="mx-auto flex w-full max-w-[860px] flex-col gap-3 px-5 py-6 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between">
        <p>AIFlowNote is a course-style AI learning page.</p>
        <div className="flex gap-4">
          <Link href="/" className="hover:text-slate-900">
            Home
          </Link>
          <Link href="/notes/deploying-to-vercel" className="hover:text-slate-900">
            Sample note
          </Link>
        </div>
      </div>
    </footer>
  );
}

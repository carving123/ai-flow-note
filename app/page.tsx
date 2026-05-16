import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Cloud,
  Server,
  TerminalSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";

const deploySteps = [
  {
    title: "Step 1：准备一个轻量应用项目",
    label: "准备项目",
    icon: Server,
    body: [
      "选择一个简单、容易部署的项目作为练习对象。AIFlowNote 使用 Next.js，所以非常适合用 Vercel 完成第一次云端部署。",
      "建议先确认本地可以运行 npm run build，再进入部署流程。这样遇到问题时，更容易判断是代码问题还是平台配置问题。"
    ],
    link: "打开部署清单 →"
  },
  {
    title: "Step 2：连接 Git 仓库",
    label: "连接仓库",
    icon: TerminalSquare,
    body: [
      "把项目推送到 GitHub，然后在 Vercel 中选择 Import Project。Vercel 会自动识别 Next.js，并填好大部分构建配置。",
      "如果项目使用环境变量，需要在 Vercel 的 Project Settings 中补齐。当前 AIFlowNote 没有强依赖环境变量。"
    ],
    link: "查看项目结构 →"
  }
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Button
        asChild
        size="icon"
        variant="outline"
        className="fixed left-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-white/90 text-slate-700 shadow-sm lg:inline-flex"
      >
        <Link href="#previous" aria-label="Previous lesson">
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </Button>

      <Button
        asChild
        size="icon"
        variant="outline"
        className="fixed right-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-white/90 text-slate-700 shadow-sm lg:inline-flex"
      >
        <Link href="#next" aria-label="Next lesson">
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>

      <main className="mx-auto w-full max-w-[860px] px-5 pb-24 pt-9 sm:px-6">
        <section className="grid grid-cols-[64px_1fr] gap-5">
          <div className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-[#f08a00] text-white shadow-sm">
            <span className="text-3xl font-bold leading-none">06</span>
            <span className="text-[11px] font-bold uppercase tracking-[0.08em]">
              Deploy
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              云端部署实操
            </h1>
            <p className="text-sm text-slate-600">~ 6 分钟 · 跟做教程</p>
            <p className="text-sm italic text-slate-500">
              “跟着做，6 分钟把 AIFlowNote 跑到云端。”
            </p>
          </div>
        </section>

        <section className="mt-8 border-b border-sky-200/80 pb-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-[#f08a00] px-3 py-2 text-sm font-bold text-white">
                6.1
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                购买与初始化
              </h2>
            </div>
            <span className="text-sm text-slate-500">3 min</span>
          </div>
        </section>

        <section className="mt-6 space-y-6">
          {deploySteps.map((step) => {
            const Icon = step.icon;

            return (
              <article key={step.title} className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800">{step.title}</h3>

                <div className="rounded-lg bg-white p-5 text-slate-700 shadow-[0_12px_28px_rgba(15,23,42,0.10)] ring-1 ring-sky-100">
                  <div className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                    <Icon className="h-5 w-5 text-slate-700" />
                    <span>{step.label}</span>
                  </div>
                  <div className="space-y-2 text-[15px] leading-7">
                    {step.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <Link
                    href="/notes/deploying-to-vercel"
                    className="mt-3 inline-flex text-sm font-semibold text-[#f08a00] hover:text-[#c96f00]"
                  >
                    {step.link}
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        <section className="mt-7 overflow-hidden rounded-lg bg-white shadow-[0_12px_28px_rgba(15,23,42,0.10)] ring-1 ring-sky-100">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
            AIFlowNote 部署面板预览
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-3 rounded-md border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-semibold text-slate-900">Project</span>
                <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                  Ready
                </span>
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <p>Framework：Next.js 15</p>
                <p>Build Command：npm run build</p>
                <p>Output：Static + App Router</p>
              </div>
            </div>

            <div className="space-y-3 rounded-md border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Cloud className="h-4 w-4 text-[#f08a00]" />
                Deployment Flow
              </div>
              <ol className="space-y-2 text-sm text-slate-600">
                <li>1. Push to GitHub</li>
                <li>2. Import on Vercel</li>
                <li>3. Confirm build settings</li>
                <li>4. Visit production URL</li>
              </ol>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

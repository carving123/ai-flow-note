export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "prompt-basics",
    title: "Prompt Basics",
    description: "A friendly primer on writing clearer requests for AI tools.",
    publishedAt: "2026-05-14",
    category: "Prompts",
    body: [
      "Start with the task, add constraints, then ask for the format you want.",
      "Short prompts are fine when the goal is clear."
    ]
  },
  {
    slug: "ai-basics",
    title: "AI Basics",
    description: "A plain-language walkthrough of what AI does and how to work with it.",
    publishedAt: "2026-05-15",
    category: "Foundations",
    body: [
      "AI tools do not think like people. They predict useful next words based on patterns learned from data, so the quality of your request matters a lot.",
      "A good first workflow is simple: describe the goal, add the context the model needs, and say what output format you want.",
      "When the answer is weak, try one change at a time. You can add examples, narrow the scope, or ask for a shorter response.",
      "Treat AI like a fast drafting partner. It is strongest when you give it a clear lane and then review the result yourself."
    ]
  },
  {
    slug: "ai-cases",
    title: "AI Cases",
    description: "Simple examples of where AI fits into everyday work.",
    publishedAt: "2026-05-16",
    category: "Foundations",
    body: [
      "AI works well for drafts, summaries, rewrites, and first-pass ideas.",
      "It is useful when the input is messy but the goal is still narrow enough to describe clearly.",
      "Good cases include email cleanup, meeting note summaries, content outlines, and quick comparisons.",
      "If the task needs exact facts or strong judgment, keep a human in the loop and treat the model as support, not authority."
    ]
  },
  {
    slug: "getting-started",
    title: "Getting Started",
    description: "A simple path for using AI without getting overwhelmed.",
    publishedAt: "2026-05-16",
    category: "Foundations",
    body: [
      "Start with one small workflow, not ten at once.",
      "Pick a task you already do often, then ask AI to help with the first draft or the rough整理.",
      "Write down the prompt that works so you can reuse it instead of starting from scratch next time.",
      "The goal is not to use AI everywhere. It is to make a few repeated tasks easier and faster."
    ]
  },
  {
    slug: "ai-risks",
    title: "AI Risks",
    description: "A quick look at where AI can go wrong and how to stay careful.",
    publishedAt: "2026-05-16",
    category: "Safety",
    body: [
      "AI can sound confident even when it is wrong, so every important answer needs review.",
      "Do not paste sensitive data into a model unless you understand where that data goes and who can access it.",
      "Watch for bias, made-up details, and overconfident summaries that hide uncertainty.",
      "A safe habit is to ask the model to explain its assumptions, then verify the parts that matter most."
    ]
  },
  {
    slug: "intro-to-aiflownote",
    title: "Intro to AIFlowNote",
    description: "A simple starting point for learning AI without losing the thread.",
    publishedAt: "2026-05-12",
    category: "Foundations",
    body: [
      "Use this space for short lessons, prompt experiments, and project notes.",
      "Keep each post focused on one idea so the learning path stays easy to scan.",
      "If you are just getting started, begin with a small task, write down what you want the model to do, then refine the request one layer at a time.",
      "AIFlowNote is built like a notebook, so each lesson can stay short, concrete, and easy to return to later."
    ]
  },
  {
    slug: "coding-plan",
    title: "Coding Plan",
    description: "A practical way to use AI when planning or changing code.",
    publishedAt: "2026-05-16",
    category: "Workflow",
    body: [
      "Ask the model to restate the current problem before proposing a fix.",
      "Break a larger change into small steps so it is easier to test and easier to reverse if needed.",
      "When reviewing code, ask for edge cases, missing tests, and places where assumptions are hidden.",
      "The best coding prompts usually include the goal, the files involved, and the constraints that must not change."
    ]
  },
  {
    slug: "writing",
    title: "Writing",
    description: "How to use AI as a drafting partner for clearer writing.",
    publishedAt: "2026-05-16",
    category: "Workflow",
    body: [
      "Use AI to turn rough notes into a cleaner first draft.",
      "Ask it to shorten, simplify, or reframe a message for a specific audience.",
      "If the output feels generic, feed it a sharper angle or a few concrete facts.",
      "Good writing with AI still depends on your taste and final edit."
    ]
  },
  {
    slug: "security",
    title: "Security",
    description: "Basic safety habits for AI tools, apps, and shared content.",
    publishedAt: "2026-05-16",
    category: "Safety",
    body: [
      "Do not treat prompts like private notes unless the product clearly says they are private.",
      "Avoid sending secrets, tokens, or user data into tools you have not checked.",
      "Review generated code and config with the same care you would use for copied code from the internet.",
      "Security gets easier when you write down what data is allowed, what is blocked, and who reviews the output."
    ]
  },
  {
    slug: "skill-guide",
    title: "Skill Guide",
    description: "A short guide to using reusable skills inside your workflow.",
    publishedAt: "2026-05-16",
    category: "Workflow",
    body: [
      "A skill is a reusable recipe for a repeated kind of task.",
      "Use one when you notice yourself asking for the same kind of help again and again.",
      "Keep each skill narrow so it is easy to trust and easy to improve.",
      "Good skills reduce setup time and help you stay consistent across similar jobs."
    ]
  },
  {
    slug: "skill-creator",
    title: "Skill-Creator",
    description: "How to design a useful skill without making it too broad.",
    publishedAt: "2026-05-16",
    category: "Workflow",
    body: [
      "Start with a single task that appears often enough to deserve a shortcut.",
      "Describe the inputs, the expected output, and the boundaries the skill must respect.",
      "Include examples if the task is easy to misunderstand.",
      "A good skill is boring in the best way: specific, repeatable, and easy to invoke."
    ]
  },
  {
    slug: "protection",
    title: "Protection",
    description: "A lightweight note on keeping people and data protected while using AI.",
    publishedAt: "2026-05-16",
    category: "Safety",
    body: [
      "The safest default is to share less, not more.",
      "Review what the model is allowed to remember, export, or reuse.",
      "For team workflows, agree on a standard for redacting sensitive details before a prompt is sent.",
      "Protection is mostly a habit: careful inputs, careful outputs, and clear ownership."
    ]
  },
  {
    slug: "deploying-to-vercel",
    title: "Deploying to Vercel",
    description: "A quick checklist for shipping the site with confidence.",
    publishedAt: "2026-05-10",
    category: "Deployment",
    body: [
      "Make sure the build passes locally, the content files are included, and the theme works in both modes."
    ]
  }
];

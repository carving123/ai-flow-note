import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { posts } from "@/lib/content";

type NotePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// Build all note pages ahead of time so content stays fast and simple.
// 预先生成所有笔记页面，让内容访问更快，也更容易维护。
export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug
  }));
}

// Give each note its own title and description for search and sharing.
// 为每篇笔记设置独立标题和描述，方便搜索和分享。
export async function generateMetadata({ params }: NotePageProps) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/notes/${post.slug}`
    },
    openGraph: {
      type: "article",
      url: `/notes/${post.slug}`,
      title: post.title,
      description: post.description,
      siteName: "AIFlowNote",
      publishedTime: post.publishedAt,
      authors: ["AIFlowNote"],
      tags: [post.category]
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.description
    }
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-4">
        <Badge variant="outline">{post.category}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="text-sm text-muted-foreground">
          Published {formatDate(post.publishedAt)}
        </p>
      </div>
      <div className="space-y-5 text-base leading-7 text-muted-foreground">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

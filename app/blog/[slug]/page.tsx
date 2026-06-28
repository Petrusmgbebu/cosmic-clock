import { getPostBySlug, getAllPosts } from "@/lib/posts";
import BlogLayout from "@/components/blog/BlogLayout";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: `${post.metadata.title} · Cosmic Clock`,
    description: post.metadata.excerpt,
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const date = new Date(post.metadata.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <BlogLayout>
      <article>
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            {post.metadata.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>{date}</span>
            {post.metadata.author && <span>· {post.metadata.author}</span>}
          </div>
        </header>

        <div className="prose prose-invert prose-lg max-w-none">
          <MDXRemote source={post.content} />
        </div>
      </article>
    </BlogLayout>
  );
}

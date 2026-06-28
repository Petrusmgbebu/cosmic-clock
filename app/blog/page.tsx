import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/blog/PostCard";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata = {
  title: "Blog · Cosmic Clock",
  description: "Thoughts on time, cycles, and the Cosmic Clock",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <BlogLayout title="Blog">
      {posts.length === 0 ? (
        <p className="text-gray-400">No posts yet. Check back soon.</p>
      ) : (
        <div className="grid gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </BlogLayout>
  );
}

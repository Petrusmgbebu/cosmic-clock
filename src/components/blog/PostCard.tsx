import Link from "next/link";
import { PostMetadata } from "@/lib/posts";

interface PostCardProps {
  post: PostMetadata;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const date = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="group p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 hover:bg-gray-800 cursor-pointer">
        <h2 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
          {post.title}
        </h2>
        {post.excerpt && (
          <p className="mt-2 text-gray-400 text-sm line-clamp-2">
            {post.excerpt}
          </p>
        )}
        <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
          <span>{date}</span>
          {post.author && <span>· {post.author}</span>}
        </div>
      </article>
    </Link>
  );
};

export default PostCard;

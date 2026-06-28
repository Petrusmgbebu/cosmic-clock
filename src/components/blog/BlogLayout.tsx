import Link from "next/link";

interface BlogLayoutProps {
  children: React.ReactNode;
  title?: string;
}

const BlogLayout: React.FC<BlogLayoutProps> = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-y-auto">
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 md:py-12">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <Link
            href="/"
            className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm flex items-center gap-2"
          >
            ← Back to Clock
          </Link>
          <span className="text-[10px] sm:text-xs text-gray-600">
            Cosmic Clock · Blog
          </span>
        </div>

        {title && (
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-white tracking-tight">
            {title}
          </h1>
        )}

        {children}
      </div>
    </div>
  );
};

export default BlogLayout;

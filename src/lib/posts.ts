import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "src/blog");

export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  author?: string;
  excerpt?: string;
  coverImage?: string;
}

export function getAllPosts(): PostMetadata[] {
  const fileNames = fs.readdirSync(postsDirectory);

  const posts = fileNames
    .filter((fileName) => /\.mdx?$/.test(fileName))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx?$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        date: data.date || new Date().toISOString(),
        author: data.author || "Cosmic Clock",
        excerpt: data.excerpt || "",
        coverImage: data.coverImage || "",
      };
    });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string) {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    metadata: {
      slug,
      title: data.title || slug,
      date: data.date || new Date().toISOString(),
      author: data.author || "Cosmic Clock",
      excerpt: data.excerpt || "",
      coverImage: data.coverImage || "",
    },
    content,
  };
}

import PostCard from "../components/blog/PostCard";
import PostCover from "../components/blog/PostCover";
import Page from "../components/layout/Page";
import PageHeader from "../components/layout/PageHeader";
import { posts } from "../data/posts";
import type { Post } from "../types";
import useDocumentTitle from "../useDocumentTitle";

export default function BlogPost({ post }: { post: Post }) {
  useDocumentTitle(post.title, post.excerpt);
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow={`${post.status === "Draft" ? "Draft" : post.date} · ${post.readTime}`}
        title={post.title}
        intro={post.excerpt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
      />
      <Page compact>
        <article className="wrap article">
          <div className="article-cover">
            <PostCover kind={post.cover} />
          </div>
          <ul className="chips">
            {post.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="prose">
            {post.body.map((b, i) => {
              if (b.type === "h") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "list")
                return (
                  <ul key={i} className="ticks">
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              if (b.type === "code")
                return (
                  <pre key={i}>
                    <code>{b.text}</code>
                  </pre>
                );
              return <p key={i}>{b.text}</p>;
            })}
          </div>
        </article>

        <section className="wrap">
          <h2>More posts</h2>
          <div className="posts posts-2">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      </Page>
    </>
  );
}

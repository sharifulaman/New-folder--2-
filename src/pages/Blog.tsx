import PostCard from "../components/blog/PostCard";
import Page from "../components/layout/Page";
import PageHeader from "../components/layout/PageHeader";
import { posts } from "../data/posts";
import useDocumentTitle from "../useDocumentTitle";

export default function Blog() {
  useDocumentTitle("Blog", "Notes on Flutter, React and interface design by Md Shariful Aman.");
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Blog posts"
        intro="Notes on Flutter, React and building interfaces people can read."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />
      <Page compact>
        <section className="wrap">
          <div className="posts">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      </Page>
    </>
  );
}

import { posts } from "../../data/posts";
import { Link } from "../../router";
import PostCard from "../blog/PostCard";
import { Icon } from "../shared/Shapes";

export default function BlogPreview() {
  return (
    <section className="wrap reveal">
      <div className="works-head">
        <h2>Blog posts</h2>
        <Link className="see-all see-all-inline" href="/blog">
          All posts <Icon id="chev-r" />
        </Link>
      </div>
      <div className="posts">
        {posts.slice(0, 3).map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}

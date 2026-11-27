import { Link } from "../../router";
import type { Post } from "../../types";
import { Icon } from "../shared/Shapes";
import PostCover from "./PostCover";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link className="post" href={`/blog/${post.slug}`}>
      <PostCover kind={post.cover} />
      <div>
        <h4>{post.title}</h4>
        <small>
          <span>
            {post.status === "Draft" ? "Draft" : post.date} · {post.readTime}
          </span>
          <Icon id="arrow-ur" />
        </small>
      </div>
    </Link>
  );
}

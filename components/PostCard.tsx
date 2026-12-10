import Link from "next/link";
import { formatDate, laneOf, type Post } from "@/lib/posts";
import { PHOTOS, photoUrl } from "@/lib/photos";

export function LaneLabel({ lane }: { lane: string }) {
  const l = laneOf(lane);
  return <div className="lane" style={{ color: l.color }}>{l.label}</div>;
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="post-card" style={{ borderTopColor: laneOf(post.lane).color }}>
      {post.cover && <img className="post-card-img" src={photoUrl(post.cover, 640)} alt={PHOTOS[post.cover].alt} loading="lazy" />}
      <LaneLabel lane={post.lane} />
      <h3 className="h3"><Link href={`/notes/${post.slug}`}>{post.title}</Link></h3>
      <p className="muted" style={{ margin: 0 }}>{post.dek}</p>
      <div className="dim" style={{ fontSize: 14 }}>{formatDate(post.date)} · {post.readMinutes} min</div>
    </article>
  );
}

export function PostRow({ post, showTopic = false }: { post: Post; showTopic?: boolean }) {
  return (
    <article className="post-row">
      <div>
        {showTopic ? <div className="lane" style={{ color: laneOf(post.lane).color }}>{post.topics[0] ?? laneOf(post.lane).label}</div> : <LaneLabel lane={post.lane} />}
        <div className="dim" style={{ fontSize: 14 }}>{formatDate(post.date)}</div>
      </div>
      <div>
        <h3 className="h3" style={{ fontSize: 26 }}><Link href={`/notes/${post.slug}`}>{post.title}</Link></h3>
        <p className="muted" style={{ margin: 0 }}>{post.dek}</p>
      </div>
      {post.cover && <img className="post-row-img" src={photoUrl(post.cover, 360)} alt="" loading="lazy" />}
    </article>
  );
}

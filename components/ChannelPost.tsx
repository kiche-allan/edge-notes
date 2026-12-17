import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import PostReader from "@/components/PostReader";
import { credit, PHOTOS, photoSrcSet, photoUrl } from "@/lib/photos";
import { getPost, getPosts, laneOf, formatDate, postUrl, type Lane } from "@/lib/posts";
import { withHeadingIds } from "@/lib/toc";
import { SERIES } from "@/lib/site";

// No searchParams here: reading them would make every post render on demand instead of being static.
export type PostRouteProps = { params: Promise<{ slug: string }> };

/** Static params for one channel: only that channel's posts get a page under it. */
export function paramsFor(lane: Lane) {
  return getPosts().filter((p) => p.lane === lane).map((p) => ({ slug: p.slug }));
}

export async function metadataFor(lane: Lane, { params }: PostRouteProps): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post && post.lane === lane ? { title: post.title, description: post.dek, alternates: { canonical: postUrl(post) } } : {};
}

/** Renders a post, but only under its own channel. /health/<tech-post> is a 404. */
export async function ChannelPost({ lane, params }: PostRouteProps & { lane: Lane }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.lane !== lane) notFound();

  const channel = laneOf(post.lane);
  const series = SERIES.find((s) => s.id === post.series);
  const inSeries = getPosts().filter((p) => p.series && p.series === post.series);
  const sameChannel = getPosts().filter((p) => p.lane === post.lane);
  const i = sameChannel.findIndex((p) => p.slug === post.slug);
  // In a series: previous and next stop. Otherwise: older and newer posts in the same channel.
  const prev = series ? inSeries.find((p) => p.part === (post.part ?? 0) - 1) : sameChannel[i + 1];
  const next = series ? inSeries.find((p) => p.part === (post.part ?? 0) + 1) : sameChannel[i - 1];
  // "On this page" guide (desktop rail) and related posts (rail on desktop, below the article on phones).
  const enBody = withHeadingIds(post.html);
  const swBody = post.sw ? withHeadingIds(post.sw.html) : undefined;
  const others = getPosts().filter((p) => p.slug !== post.slug && !(series && p.series === post.series));
  const related = [...others.filter((p) => p.lane === post.lane), ...others.filter((p) => p.lane !== post.lane)].slice(0, 3).map((p) => ({
    href: postUrl(p), title: p.title, meta: `${laneOf(p.lane).label} · ${formatDate(p.date)}`,
    img: p.cover ? photoUrl(p.cover, 160) : undefined,
  }));
  const seriesBox = series ? { title: series.title, stops: inSeries.map((p) => ({ href: postUrl(p), title: p.title, part: p.part ?? 0, current: p.slug === post.slug })).sort((a, b) => a.part - b.part) } : undefined;
  const kicker = `${channel.label}${series ? ` · ${series.title}, part ${post.part} of ${series.stops.length}` : ""}`;

  return (
    <>
      <PostReader
        slug={post.slug}
        channelHref={`/${post.lane}`}
        path={postUrl(post)}
        kicker={kicker}
        date={formatDate(post.date)}
        readMinutes={post.readMinutes}
        en={{ title: post.title, dek: post.dek, html: enBody.html }}
        sw={post.sw && swBody ? { ...post.sw, html: swBody.html } : undefined}
        toc={{ en: enBody.toc, sw: swBody?.toc }}
        related={related}
        seriesBox={seriesBox}
        color={channel.color}
        hops={post.hops}
        cover={post.cover ? { src: photoUrl(post.cover, 1600), srcSet: photoSrcSet(post.cover, [640, 960, 1280, 1600]), alt: PHOTOS[post.cover].alt, credit: credit(post.cover) } : undefined}
        source={post.source}
      />
      {(prev || next) && (
        <section className="top-rule">
          <div className="wrap row" style={{ padding: "48px 32px 72px", gap: 24 }}>
            <div className="grow stack" style={{ gap: 8 }}>
              <span className="kicker sm" style={{ color: "var(--muted2)" }}>{series ? "Previous stop" : `Older in ${channel.label}`}</span>
              {prev ? <Link href={postUrl(prev)} className="serif" style={{ fontSize: 22 }}>{prev.title}</Link> : <span className="serif dim" style={{ fontSize: 22 }}>{series ? "This is the first stop." : "This is the oldest one."}</span>}
            </div>
            <div className="grow stack" style={{ gap: 8, textAlign: "right" }}>
              <span className="kicker sm">{series ? "Next stop" : `Newer in ${channel.label}`}</span>
              {next ? <Link href={postUrl(next)} className="serif" style={{ fontSize: 22 }}>{next.title}</Link> : <span className="serif dim" style={{ fontSize: 22 }}>{series ? series.stops[post.part ?? 0] ?? "Coming soon" : "You're up to date."}</span>}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

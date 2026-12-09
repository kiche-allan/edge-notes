import type { Metadata } from "next";
import Link from "next/link";
import LensGallery from "@/components/sections/Lens";
import { PostRow } from "@/components/PostCard";
import SubscribeForm from "@/components/SubscribeForm";
import { getPosts } from "@/lib/posts";
import { LENS, SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Lens", description: SECTION_META.lens.lede };

export default function LensPage() {
  const meta = SECTION_META.lens;
  const posts = getPosts().filter((p) => p.lane === "lens");
  return (
    <div className="lens-page">
      <section className="wrap stack" style={{ padding: "64px 32px 24px" }}>
        <div className="kicker" style={{ color: "var(--lens-glow)" }}>{meta.kicker}</div>
        <h1 className="display" style={{ maxWidth: 900 }}>Nairobi, through my <em style={{ color: "var(--lens-glow)" }}>lens</em>.</h1>
        <p className="lede" style={{ color: "#C9C0B0", maxWidth: 620 }}>{meta.lede}</p>
      </section>
      <LensGallery {...LENS} />
      {posts.length > 0 && (
        <section className="wrap" style={{ padding: "56px 32px" }}>
          <div className="between" style={{ paddingBottom: 12 }}>
            <h2 className="h2" style={{ fontSize: 36 }}>Behind the shots</h2>
            <Link href="/notes?lane=lens" className="link">All Lens posts</Link>
          </div>
          {posts.map((p) => <PostRow key={p.slug} post={p} showTopic />)}
        </section>
      )}
      <section id="subscribe" className="subscribe" style={{ background: "var(--lens-glow)", color: "#12110F" }}>
        <div className="wrap">
          <h2 className="h2" style={{ flex: "1 1 360px", fontSize: 38 }}>New photos and films, straight to your inbox.</h2>
          <SubscribeForm id="email-lens" channels={["lens"]} label="Subscribe to Lens" />
        </div>
      </section>
    </div>
  );
}

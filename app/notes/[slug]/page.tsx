import { notFound, permanentRedirect } from "next/navigation";
import { getPost, postUrl } from "@/lib/posts";

// Old addresses (/notes/<slug>) still work: they redirect for good to /<channel>/<slug>.
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> };

export default async function OldPostUrl({ params, searchParams }: Props) {
  const { slug } = await params;
  const { lang } = await searchParams;
  const post = getPost(slug);
  if (!post) notFound();
  permanentRedirect(`${postUrl(post)}${lang === "sw" ? "?lang=sw" : ""}`);
}

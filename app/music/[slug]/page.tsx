import { ChannelPost, metadataFor, paramsFor, type PostRouteProps } from "@/components/ChannelPost";

export const dynamicParams = false; // only music posts live here
export const generateStaticParams = () => paramsFor("music");
export const generateMetadata = (props: PostRouteProps) => metadataFor("music", props);

export default function Page(props: PostRouteProps) {
  return <ChannelPost lane="music" {...props} />;
}

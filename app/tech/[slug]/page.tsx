import { ChannelPost, metadataFor, paramsFor, type PostRouteProps } from "@/components/ChannelPost";

export const dynamicParams = false; // only tech posts live here
export const generateStaticParams = () => paramsFor("tech");
export const generateMetadata = (props: PostRouteProps) => metadataFor("tech", props);

export default function Page(props: PostRouteProps) {
  return <ChannelPost lane="tech" {...props} />;
}

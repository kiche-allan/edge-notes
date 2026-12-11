import { ChannelPost, metadataFor, paramsFor, type PostRouteProps } from "@/components/ChannelPost";

export const dynamicParams = false; // only lifestyle posts live here
export const generateStaticParams = () => paramsFor("lifestyle");
export const generateMetadata = (props: PostRouteProps) => metadataFor("lifestyle", props);

export default function Page(props: PostRouteProps) {
  return <ChannelPost lane="lifestyle" {...props} />;
}

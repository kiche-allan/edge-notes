import { ChannelPost, metadataFor, paramsFor, type PostRouteProps } from "@/components/ChannelPost";

export const dynamicParams = false; // only lens posts live here
export const generateStaticParams = () => paramsFor("lens");
export const generateMetadata = (props: PostRouteProps) => metadataFor("lens", props);

export default function Page(props: PostRouteProps) {
  return <ChannelPost lane="lens" {...props} />;
}

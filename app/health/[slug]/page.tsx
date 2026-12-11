import { ChannelPost, metadataFor, paramsFor, type PostRouteProps } from "@/components/ChannelPost";

export const dynamicParams = false; // only health posts live here
export const generateStaticParams = () => paramsFor("health");
export const generateMetadata = (props: PostRouteProps) => metadataFor("health", props);

export default function Page(props: PostRouteProps) {
  return <ChannelPost lane="health" {...props} />;
}

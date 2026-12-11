import { ChannelPost, metadataFor, paramsFor, type PostRouteProps } from "@/components/ChannelPost";

export const dynamicParams = false; // only signals posts live here
export const generateStaticParams = () => paramsFor("signals");
export const generateMetadata = (props: PostRouteProps) => metadataFor("signals", props);

export default function Page(props: PostRouteProps) {
  return <ChannelPost lane="signals" {...props} />;
}

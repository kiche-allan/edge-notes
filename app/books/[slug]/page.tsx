import { ChannelPost, metadataFor, paramsFor, type PostRouteProps } from "@/components/ChannelPost";

export const dynamicParams = false; // only books posts live here
export const generateStaticParams = () => paramsFor("books");
export const generateMetadata = (props: PostRouteProps) => metadataFor("books", props);

export default function Page(props: PostRouteProps) {
  return <ChannelPost lane="books" {...props} />;
}

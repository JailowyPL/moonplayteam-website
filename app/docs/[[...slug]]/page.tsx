import { DocsBody, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import defaultComponents from "fumadocs-ui/mdx";
import { notFound } from "next/navigation";
import { cover } from "@/lib/media";
import { source } from "@/lib/source";
type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => source.generateParams();
export async function generateMetadata({ params }: Props) {
  return { title: source.getPage((await params).slug)?.data.title };
}
export default async function Page({ params }: Props) {
  const page = source.getPage((await params).slug) ?? notFound();
  const Body = page.data.body;
  const image = cover(page.data.title ?? "");
  return (
    <DocsPage toc={page.data.toc}>
      {image && <img src={image} alt="" className="w-full h-56 object-cover rounded-2xl" />}
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsBody><Body components={{ ...defaultComponents, img: (p) => <img {...p} loading="lazy" /> }} /></DocsBody>
    </DocsPage>
  );
}

import { DocsBody, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import defaultComponents from "fumadocs-ui/mdx";
import { notFound } from "next/navigation";
import { source } from "@/lib/source";
type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => source.generateParams();
export async function generateMetadata({ params }: Props) {
  const page = source.getPage((await params).slug);
  return {
    title: "MoonPlay Team",
    description: page?.data.description,
  };
}
export default async function Page({ params }: Props) {
  const page = source.getPage((await params).slug) ?? notFound();
  const Body = page.data.body;
  return (
    <DocsPage toc={page.data.toc}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsBody><Body components={{ ...defaultComponents, img: () => null }} /></DocsBody>
    </DocsPage>
  );
}

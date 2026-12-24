import { defineConfig } from "fumadocs-mdx/config";
import rehypeRaw from "rehype-raw";
export default defineConfig({ mdxOptions: { remarkImageOptions: false, rehypePlugins: (v) => [[rehypeRaw, { passThrough: ["mdxjsEsm", "mdxJsxFlowElement", "mdxJsxTextElement", "mdxFlowExpression", "mdxTextExpression"] }], ...v] } });

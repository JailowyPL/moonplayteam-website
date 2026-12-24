import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsProvider } from "@/components/docs-provider";
import { source } from "@/lib/source";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-root">
      <DocsProvider>
        <DocsLayout
          tree={source.getPageTree()}
          nav={{ title: "MoonPlay Team", url: "/" }}
          themeSwitch={{ enabled: false }}
          links={[
            { text: "Projects", url: "/projects/" },
            { text: "About", url: "/about/" },
            { text: "Contact", url: "/contact/" },
          ]}
        >
          {children}
        </DocsLayout>
      </DocsProvider>
    </div>
  );
}

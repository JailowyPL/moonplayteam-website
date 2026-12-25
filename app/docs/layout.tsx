import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsProvider } from "@/components/docs-provider";
import { moonplayLogo } from "@/lib/data";
import { source } from "@/lib/source";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-root">
      <DocsProvider>
        <DocsLayout
          tree={source.getPageTree()}
          nav={{
            title: (
              <span className="docs-brand">
                <img src={moonplayLogo} alt="" width="27" height="27" />
                MoonPlay Team
              </span>
            ),
            url: "/",
          }}
          themeSwitch={{ enabled: false }}
          links={[
            { text: "Projects", url: "/projects/" },
            { text: "About", url: "/about/" },
            { text: "Contact", url: "/contact/" },
            { text: "Create with us", url: "/create-with-us/" },
          ]}
        >
          {children}
        </DocsLayout>
      </DocsProvider>
    </div>
  );
}

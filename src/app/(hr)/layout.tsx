import type { Viewport } from "next";
import SiteShell from "@/components/layout/SiteShell";
import { rootMetadata } from "@/lib/seo";

export const metadata = rootMetadata("hr");

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
  colorScheme: "light",
};

export default function HrLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="hr">{children}</SiteShell>;
}

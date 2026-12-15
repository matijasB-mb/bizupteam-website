import AboutView, { aboutMeta } from "@/views/AboutView";

export const metadata = aboutMeta("hr");

export default function Page() {
  return <AboutView lang="hr" />;
}

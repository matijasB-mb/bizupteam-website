import TermsView, { termsMeta } from "@/views/TermsView";

export const metadata = termsMeta("hr");

export default function Page() {
  return <TermsView lang="hr" />;
}

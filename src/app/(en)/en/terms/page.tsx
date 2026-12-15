import TermsView, { termsMeta } from "@/views/TermsView";

export const metadata = termsMeta("en");

export default function Page() {
  return <TermsView lang="en" />;
}

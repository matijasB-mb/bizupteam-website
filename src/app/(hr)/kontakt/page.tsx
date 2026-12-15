import ContactView, { contactMeta } from "@/views/ContactView";

export const metadata = contactMeta("hr");

export default function Page() {
  return <ContactView lang="hr" />;
}

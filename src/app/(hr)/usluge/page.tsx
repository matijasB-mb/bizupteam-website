import ServicesView, { servicesMeta } from "@/views/ServicesView";

export const metadata = servicesMeta("hr");

export default function Page() {
  return <ServicesView lang="hr" />;
}

import ServicesView, { servicesMeta } from "@/views/ServicesView";

export const metadata = servicesMeta("en");

export default function Page() {
  return <ServicesView lang="en" />;
}

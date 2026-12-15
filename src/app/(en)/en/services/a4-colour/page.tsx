import { a4ColourMeta, A4ColourView } from "@/views/DeviceViews";

export const metadata = a4ColourMeta("en");

export default function Page() {
  return <A4ColourView lang="en" />;
}

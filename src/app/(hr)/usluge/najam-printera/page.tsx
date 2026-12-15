import RentalView, { rentalMeta } from "@/views/RentalView";

export const metadata = rentalMeta("hr");

export default function Page() {
  return <RentalView lang="hr" />;
}

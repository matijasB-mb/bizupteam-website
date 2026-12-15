import RentalView, { rentalMeta } from "@/views/RentalView";

export const metadata = rentalMeta("en");

export default function Page() {
  return <RentalView lang="en" />;
}

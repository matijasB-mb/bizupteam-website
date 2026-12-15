import TeamView, { teamMeta } from "@/views/TeamView";

export const metadata = teamMeta("en");

export default function Page() {
  return <TeamView lang="en" />;
}

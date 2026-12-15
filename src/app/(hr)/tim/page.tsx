import TeamView, { teamMeta } from "@/views/TeamView";

export const metadata = teamMeta("hr");

export default function Page() {
  return <TeamView lang="hr" />;
}

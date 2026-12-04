import type { Project } from "@/data/projects";
import { WorkTiles } from "@/components/sections/work-tiles";

/*
  Work section: delivered work only. Demo designs now have their own page at
  /demos, so there is no tab and nothing to switch.
*/
export function WorkSwitch({ items }: { items: Project[] }) {
  return <WorkTiles items={items} />;
}

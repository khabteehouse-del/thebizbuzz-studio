import { projects } from "@/data/projects";
import { Reveal } from "@/components/shared/reveal";
import { WorkConsole } from "@/components/sections/work-console";

/*
  The home page shows the lead three of each kind in the console.
  Everything else lives on /work. Voyager has its own home section,
  so it is left out of the list here.
*/
const HOME_COUNT = 3;

export function Work() {
  const client = projects.filter((p) => p.kind === "client");
  const product = projects.filter((p) => p.kind === "product" && p.id !== "voyager");

  return (
    <section id="work" className="bg-ink py-14 md:py-24">
      <div className="shell">
        <Reveal>
          <h2 className="section-label">
            Selected work
            <span className="sr-only">: websites and AI tools we built and shipped</span>
          </h2>
        </Reveal>

        <div className="mt-6 md:mt-8">
          <WorkConsole
            client={client.slice(0, HOME_COUNT)}
            product={product.slice(0, HOME_COUNT)}
            totalClient={client.length}
            totalProduct={projects.filter((p) => p.kind === "product").length}
          />
        </div>
      </div>
    </section>
  );
}

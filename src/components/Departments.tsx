import { Handshake, Landmark, Users, Megaphone, ChartNoAxesCombined, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { departments, type DepartmentPerson } from "./departments-data";

const departmentIcons = [Handshake, Landmark, Users, Megaphone, ChartNoAxesCombined];

function Person({ person, lead = false }: { person: DepartmentPerson; lead?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/15 bg-primary/5 text-primary ${lead ? "h-16 w-16" : "h-12 w-12"}`}>
        {person.photo ? (
          <img src={person.photo} alt={person.name} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <span role="img" aria-label={`Photo placeholder for ${person.name}`} className={lead ? "text-lg font-semibold" : "text-sm font-semibold"}>
            {person.name.split(" ").map((part) => part[0]).join("")}
          </span>
        )}
      </div>
      <div className="min-w-0">
        <p className={`break-words leading-snug ${lead ? "font-semibold text-primary" : "font-medium text-foreground"}`}>{person.name}</p>
        <p className="mt-1 text-xs text-muted-foreground">{lead ? "Department Lead" : "Team Member"}</p>
      </div>
    </div>
  );
}

export default function Departments() {
  return (
    <section id="our-departments" aria-labelledby="departments-heading" className="scroll-mt-24 bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Working together</p>
            <h2 id="departments-heading" className="text-4xl font-bold text-primary md:text-5xl">Our Departments</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Lenity Hearts Organisation operates through five departments working collaboratively towards
              our mission and vision. Each department brings dedicated people and complementary
              responsibilities to our shared work with communities.
            </p>
          </div>

          <div className="space-y-6">
            {departments.map((department, index) => {
              const Icon = departmentIcons[index] ?? Users;
              return (
                <Card key={department.name} className="overflow-hidden rounded-lg border-border border-t-4 border-t-secondary shadow-sm">
                  <CardContent className="grid gap-8 p-6 md:p-8 lg:grid-cols-[1fr_1.3fr_1fr]">
                    <div>
                      <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="text-sm font-semibold text-muted-foreground">0{index + 1}</span>
                      </div>
                      <h3 className="text-2xl font-bold leading-snug text-primary">{department.name}</h3>
                    </div>

                    <div>
                      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Responsibilities</h4>
                      <ul className="space-y-3">
                        {department.responsibilities.map((responsibility) => (
                          <li key={responsibility} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/80">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                      <Person person={department.lead} lead />
                      <div className="mt-5 space-y-4 border-t border-border pt-5">
                        {department.members.map((person) => <Person key={person.name} person={person} />)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 border-t border-border pt-10 text-center">
            <p className="text-2xl font-bold leading-relaxed text-primary">One Organisation. One Vision. Collective Impact.</p>
            <p className="mt-3 text-lg font-medium text-muted-foreground">We Rise by Lifting Others.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
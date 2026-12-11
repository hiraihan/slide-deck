"use client";

import { Leaf, Recycle, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { Float, Headline, NeuPanel, Sub } from "./shared";

type ImpactChamber = {
  key: string;
  icon: LucideIcon;
  title: string;
  description: string;
  outcomeTitle: string;
  outcomeDetail: string;
  tags: string[];
  accentText: string;
};

const CHAMBERS: ImpactChamber[] = [
  {
    key: "environmental",
    icon: Leaf,
    title: "Environmental",
    description:
      "Measurable material flow from padukuhan intake to sorting recovery and tracked residue reduction.",
    outcomeTitle: "Closed-Loop Material Ledger",
    outcomeDetail:
      "Every incoming load is weighed, classified, and traced to bioconversion, recycling, or residue.",
    tags: ["Padukuhan Provenance", "Sorting Yield", "Residue Visibility"],
    accentText: "text-olive",
  },
  {
    key: "economic",
    icon: TrendingUp,
    title: "Economic",
    description:
      "Structured production, live stock readiness, and direct marketplace access for circular village products.",
    outcomeTitle: "Village Circular Commerce",
    outcomeDetail:
      "Recovered organic & inorganic fractions become inventoried products ready for local buyers.",
    tags: ["Maggot & Kasgot", "Salted Eggs & Paving", "Buyer Demand"],
    accentText: "text-terracotta",
  },
  {
    key: "social",
    icon: Users,
    title: "Social",
    description:
      "Shared operational clarity and SOP-guided decisions for TPST managers, operators, and 18 padukuhan.",
    outcomeTitle: "Shared Village Intelligence",
    outcomeDetail:
      "Operators and kalurahan stakeholders consult the same live records and SOP knowledge base.",
    tags: ["18 Padukuhan", "SOP Knowledge Base", "Transparent Reporting"],
    accentText: "text-amber",
  },
];

export type Slide05ImpactProps = {
  index?: number;
  reduced?: boolean;
  active?: boolean;
};

export default function Slide05Impact({ reduced = false }: Slide05ImpactProps) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-clay px-24 py-16">
      <header>
        <Headline className="text-[66px]">
          Towards a <span className="text-terracotta">Smarter</span>{" "}
          <span className="text-olive">Circular Village</span>
        </Headline>
        <Sub className="mt-3">
          Measurable environmental flow, stronger community commerce, and
          transparent village governance.
        </Sub>
      </header>

      <section
        aria-label="Three pillars of circular village impact"
        className="mt-8 grid flex-1 grid-cols-3 items-stretch gap-9"
      >
        {CHAMBERS.map((chamber, idx) => {
          const Icon = chamber.icon;
          return (
            <Float
              key={chamber.key}
              delay={reduced ? 0 : 0.2 + idx * 0.08}
              className="h-full"
            >
              <NeuPanel className="flex h-full flex-col justify-between p-9">
                <div>
                  <div
                    className={`neu-inset flex h-16 w-16 items-center justify-center rounded-2xl ${chamber.accentText}`}
                  >
                    <Icon className="h-8 w-8" strokeWidth={2} aria-hidden />
                  </div>
                  <h3 className="mt-5 font-heading text-[32px] font-semibold leading-tight text-ink">
                    {chamber.title}
                  </h3>
                  <p className="mt-2.5 text-[20px] leading-relaxed text-ink-soft">
                    {chamber.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="neu-inset rounded-2xl p-5">
                    <p className={`font-heading text-[19px] font-semibold ${chamber.accentText}`}>
                      {chamber.outcomeTitle}
                    </p>
                    <p className="mt-1.5 text-[16px] leading-snug text-ink-soft">
                      {chamber.outcomeDetail}
                    </p>
                  </div>

                  <div className="neu-inset-sm flex flex-wrap gap-2 rounded-2xl p-4">
                    {chamber.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`neu-raised-sm rounded-full px-3.5 py-1.5 text-[15px] font-semibold ${chamber.accentText}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </NeuPanel>
            </Float>
          );
        })}
      </section>

      <Float delay={reduced ? 0 : 0.48}>
        <NeuPanel
          large
          className="mt-9 flex items-center justify-between gap-10 px-12 py-9"
        >
          <div>
            <h2 className="font-heading text-[46px] font-semibold leading-tight tracking-[-0.02em] text-ink">
              Turning Circular Practices into{" "}
              <span className="text-terracotta">Data-Driven Progress.</span>
            </h2>
            <p className="mt-2 text-[20px] font-medium text-ink-soft">
              Sinduadi Circular Intelligence — Empowering Kalurahan
              Sinduadi&apos;s Running Circular Economy
            </p>
          </div>

          <div className="neu-inset flex h-24 w-24 shrink-0 items-center justify-center rounded-full">
            <Recycle className="h-11 w-11 text-olive" strokeWidth={2} aria-hidden />
          </div>
        </NeuPanel>
      </Float>
    </div>
  );
}

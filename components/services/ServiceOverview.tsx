"use client";

import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ServiceRichText } from "@/components/services/ServiceRichText";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Service } from "@/lib/data/services";

export function ServiceOverview({
  service,
  sectionIndex = "01",
}: {
  service: Service;
  sectionIndex?: string;
}) {
  const { page } = service;

  return (
    <section
      aria-labelledby="service-overview-heading"
      className="surface-page relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionLabel index={sectionIndex} label="Overview" />
            <RevealText
              as="h2"
              id="service-overview-heading"
              text={page.overviewTitle}
              className="text-h2 mt-10 max-w-[480px] font-semibold text-white"
            />
            <Reveal delay={0.15} className="mt-8">
              <ul className="flex flex-wrap gap-2">
                {page.stackTags.map((tag) => (
                  <li
                    key={tag}
                    className="t-label border-line text-mist-2 border px-3 py-1.5 text-[10px]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="space-y-7 lg:col-span-7">
            {page.overview.map((paragraph, i) => (
              <Reveal key={i} delay={0.08 * i} y={24}>
                <p className="text-mist text-[16.5px] leading-relaxed md:text-[17.5px]">
                  {typeof paragraph === "string" ? (
                    paragraph
                  ) : (
                    <ServiceRichText parts={paragraph} />
                  )}
                </p>
              </Reveal>
            ))}
            {page.overviewBlocks?.map((block, blockIndex) => {
              const Heading = block.level === "h3" ? "h3" : "h2";
              return (
                <Reveal
                  key={block.title}
                  delay={0.08 * (page.overview.length + blockIndex)}
                  y={24}
                >
                  <div className="border-line border-t pt-8">
                    <Heading className="text-h3 font-semibold text-white">
                      {block.title}
                    </Heading>
                    {block.paragraphs?.map((paragraph, i) => (
                      <p key={i} className="text-mist mt-5 text-[16px] leading-relaxed">
                        <ServiceRichText parts={paragraph} />
                      </p>
                    ))}
                    {block.items && (
                      <ul className="mt-6 space-y-4">
                        {block.items.map((item, i) => (
                          <li
                            key={i}
                            className="text-mist flex items-start gap-3 text-[15.5px] leading-relaxed"
                          >
                            <span
                              aria-hidden
                              className="bg-accent mt-2.5 h-1 w-1 shrink-0"
                            />
                            <span>
                              <ServiceRichText parts={item} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

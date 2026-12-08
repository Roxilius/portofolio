import {
  ExperienceProvider,
  ExperienceRail,
  ExperienceTimeline,
} from "@/components/experience-timeline";
import { Section } from "@/components/section";

export function Experience() {
  return (
    <ExperienceProvider>
      <Section id="experience" lead="Most recent first." rail={<ExperienceRail />}>
        <ExperienceTimeline />
      </Section>
    </ExperienceProvider>
  );
}

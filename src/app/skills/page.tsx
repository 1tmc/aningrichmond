
import Heading from "@/components/Heading";
import SkillsFooter from "@/components/SkillsFotter";
import { Badge } from "@/components/ui/badge";
import { LightbulbIcon } from "lucide-react";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { portfolioConfig } from "@/config/portfolio.config";

const skillSections = [
  {
    title: "Programming Languages",
    items: portfolioConfig.skills.programmingLanguages,
  },
  {
    title: "Frameworks & Libraries",
    items: portfolioConfig.skills.frameworks,
  },
  {
    title: "State Management",
    items: portfolioConfig.skills.stateManagement,
  },
  {
    title: "Backend & Databases",
    items: portfolioConfig.skills.backend,
  },
  {
    title: "Development Tools & Technologies",
    items: portfolioConfig.skills.tools,
  },
  {
    title: "SEO & Digital Marketing",
    items: portfolioConfig.skills.seo,
  },
  {
    title: "Graphic Design & Creative Tools",
    items: portfolioConfig.skills.creativeTools,
  },
];

const SkillPage = () => {
  return (
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-hidden">
      <Badge variant="secondary" className="gap-1.5 py-1">
        <LightbulbIcon className="w-4 h-4" />
        My Skills
      </Badge>

      <div className="flex flex-col gap-6 w-full">
        <Heading>My Technical Experience & Skills.</Heading>

        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            I am a Software Engineer and Digital Solutions Developer with
            experience building modern web and mobile applications. I work
            with JavaScript, TypeScript, React, Next.js, Vue.js, React Native,
            Node.js, Supabase and Firebase. I also have experience in
            state management, database technologies, SEO, graphic design
            and video editing.
          </p>
        </FramerWrapper>

        {skillSections.map((section, index) => (
          <FramerWrapper
            key={section.title}
            y={100}
            delay={0.2 + index * 0.04}
            className="block w-full"
          >
            <h2 className="gap-2 text-2xl font-poppins text-primary font-semibold flex text_underline relative max-sm:text-xl mb-4">
              {section.title}
            </h2>

            <div className="w-full grid grid-cols-7 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2 gap-4">
              <SkillsFooter items={section.items} />
            </div>
          </FramerWrapper>
        ))}
      </div>
    </div>
  );
};

export default SkillPage;

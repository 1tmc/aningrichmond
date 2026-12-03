
import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Users } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

const experiencePage = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-start gap-8 overflow-hidden">

      {/* WORK EXPERIENCE */}
      <section className="w-full flex flex-col gap-5">

        <Badge variant="secondary" className="gap-1.5 py-1">
          <Briefcase className="h-4 w-4" />
          Work Experience
        </Badge>

        <div className="flex flex-col gap-3">
          <Heading>My Work Experience</Heading>
          <p className="font-poppins text-base text-primary/80 max-sm:text-sm">
            My professional experience across software development,
            digital solutions, customer service and business operations.
          </p>
        </div>

        <div className="flex h-fit w-full flex-col">
          {portfolioConfig.experience.map((job, index) => (
            <div className="flex h-fit w-full" key={`${job.company}-${index}`}>

              <FramerWrapper
                y={0}
                x={-100}
                delay={0.2 + index * 0.1}
                className="flex w-1/4 items-center justify-evenly font-rubik text-sm max-sm:text-xs"
              >
                {job.period}
              </FramerWrapper>

              <FramerWrapper
                y={0}
                x={100}
                delay={0.2 + index * 0.1}
                className="education_point relative flex w-3/4 flex-col gap-3 border-l-4 border-l-[#3c3c3c] p-4"
              >
                <div className="font-rubik text-xl max-sm:text-lg">
                  {job.position}
                </div>

                <div className="font-medium text-primary max-sm:text-sm">
                  {job.company}
                </div>

                <p className="font-poppins text-sm text-muted-foreground">
                  {job.location}
                </p>

                <p className="w-full font-poppins text-sm text-primary max-sm:text-xs">
                  {job.description}
                </p>
              </FramerWrapper>

            </div>
          ))}
        </div>
      </section>

      {/* PROFESSIONAL REFERENCES */}
      <section className="w-full flex flex-col gap-5">

        <Badge variant="secondary" className="gap-1.5 py-1">
          <Users className="h-4 w-4" />
          References
        </Badge>

        <div className="flex flex-col gap-3">
          <Heading>Professional References</Heading>
          <p className="font-poppins text-base text-primary/80 max-sm:text-sm">
            Professionals who can provide insight into my work experience,
            technical abilities, professional conduct and performance.
          </p>
        </div>

        <div className="flex h-fit w-full flex-col">
          {portfolioConfig.references.map((reference, index) => (
            <div className="flex h-fit w-full" key={reference.name}>

              <FramerWrapper
                y={0}
                x={-100}
                delay={0.2 + index * 0.1}
                className="flex w-1/4 items-center justify-evenly font-rubik text-sm max-sm:text-xs"
              >
                {reference.location}
              </FramerWrapper>

              <FramerWrapper
                y={0}
                x={100}
                delay={0.2 + index * 0.1}
                className="education_point relative flex w-3/4 flex-col gap-3 border-l-4 border-l-[#3c3c3c] p-4"
              >
                <div className="font-rubik text-xl max-sm:text-lg">
                  {reference.name}
                </div>

                <div className="font-medium text-primary max-sm:text-sm">
                  {reference.position}
                </div>

                <div className="font-poppins text-sm text-muted-foreground">
                  {reference.company}
                </div>

                <p className="font-poppins text-sm text-primary/80">
                  {reference.referenceType}
                </p>

                <div className="mt-1 border-t border-border pt-3">
                  <p className="text-xs text-muted-foreground">
                    Contact details available upon request.
                  </p>
                </div>

              </FramerWrapper>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default experiencePage;


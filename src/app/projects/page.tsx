import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import ProjectCards from "@/components/ProjectsCard";
import GraphicDesignGallery from "@/components/GraphicDesignGallery";
import { Badge } from "@/components/ui/badge";
import { Layers } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

const projectsPage = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-start gap-5 overflow-hidden">

      {/* Page Badge */}
      <Badge variant="secondary" className="gap-1.5 py-1">
        <Layers className="h-4 w-4" />
        Projects
      </Badge>

      {/* Page Heading */}
      <div className="flex flex-col gap-3">
        <Heading>My Projects</Heading>

        <FramerWrapper y={0} x={200}>
          <p className="w-full font-poppins text-lg text-primary max-sm:text-base">
            I love to build cool projects. Here, you will find a curated
            collection of my creative endeavors and technical projects.
            Each piece represents a journey of innovation, problem-solving
            and continuous learning. Feel free to explore my work.
          </p>
        </FramerWrapper>
      </div>

      {/* Software Development Projects */}
      <section className="w-full">
        <h2 className="mb-5 text-2xl font-bold">
          Software Development Projects
        </h2>

        <div className="flex w-full flex-row flex-wrap gap-3 max-lg:flex-col">
          {portfolioConfig.projects.map((val, indx) => (
            <ProjectCards
              key={val.title}
              value={val}
              num={indx}
            />
          ))}
        </div>
      </section>

      {/* Graphic Design Portfolio */}
      <GraphicDesignGallery />

    </div>
  );
};

export default projectsPage;
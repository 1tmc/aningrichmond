import Image from "next/image";
import FramerWrapper from "@/components/animation/FramerWrapper";

const graphicDesigns = Array.from({ length: 20 }, (_, index) => ({
  title: `Creative Design ${index + 1}`,
  category: "Graphic Design",
  image: `/designs/${index + 1}.jpg`,
}));

const GraphicDesignGallery = () => {
  return (
    <section className="mt-12 w-full">
      <div className="mb-6 flex flex-col gap-3">
        <h2 className="text-2xl font-bold md:text-3xl">
          Graphic Design Portfolio
        </h2>

        <p className="max-w-3xl text-base text-primary/80 max-sm:text-sm">
          A collection of my creative work, including graphic design,
          promotional artwork, branding, social media designs and visual
          content.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {graphicDesigns.map((design, index) => (
          <FramerWrapper key={design.image} y={30} x={0}>
            <div className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
                <Image
                  src={design.image}
                  alt={`Richmond Aning Graphic Design ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {design.category}
                </p>
                <h3 className="mt-1 font-semibold">{design.title}</h3>
              </div>
            </div>
          </FramerWrapper>
        ))}
      </div>
    </section>
  );
};

export default GraphicDesignGallery;
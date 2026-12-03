import Image from "next/image";

const HeroImage = () => {
  return (
    <Image
      src="/rich.jpg"
      alt="Richmond Aning"
      loading="eager"
      priority
      height={1000}
      width={1000}
      className="rounded-3xl object-cover"
    />
  );
};

export default HeroImage;
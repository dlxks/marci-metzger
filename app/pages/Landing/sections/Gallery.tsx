"use client";

import Carousel from "@/app/components/Carousel";

const carouselImages: string[] = [
  "/assets/land1.png",
  "/assets/land2.png",
  "/assets/land3.png",
  "/assets/land4.png",
  "/assets/land5.png",
  "/assets/land6.png",
];

const Gallery = () => {
  return (
    <section className="py-16 px-6">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <h1 className="text-4xl text-center mb-8">Gallery</h1>

        <div className="relative w-full max-w-4xl mx-auto ">
          <Carousel
            images={carouselImages}
            autoPlay={true}
            autoPlayTime={5000}
          />
        </div>
      </div>
    </section>
  );
};

export default Gallery;

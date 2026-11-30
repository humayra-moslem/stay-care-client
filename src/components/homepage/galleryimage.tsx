import React from "react";
import Image from "next/image";
import { Camera, Heart } from "lucide-react";
const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85",
    alt: "Two happy dogs outdoors",
    className: "md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85",
    alt: "A curious cat looking at the camera",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85",
    alt: "A golden dog resting",
    className: "",
  },
];
const Galleryimage = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* {galleryImages.map((image) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={900}
          height={900}
          className={`h-full w-full object-cover rounded-lg ${image.className}`}
        />
      ))} */}
       <section id="gallery" className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#e46238]">
                <Camera size={16} /> From our community
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#293241] sm:text-4xl">
                Moments worth sharing
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#687382]">
              Every bowl filled, hand held, and happy adoption is part of the
              StayCare story.
            </p>
          </div>
          <div className="grid auto-rows-[220px] gap-4 md:grid-cols-2">
            {galleryImages.map((image) => (
              <div
                key={image.src}
                role="img"
                aria-label={image.alt}
                className={`group relative overflow-hidden rounded-3xl bg-stone-200 bg-cover bg-center ${image.className}`}
                style={{ backgroundImage: `url(${image.src})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#293241]/55 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="absolute bottom-5 left-5 flex items-center gap-2 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
                  <Heart size={16} fill="currentColor" /> Shared with love
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Galleryimage;

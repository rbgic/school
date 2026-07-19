import React, { useState } from "react";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";

// Images
import physics1 from "../assets/phisics.jpeg";
import physics2 from "../assets/physics2.jpeg";
import physics3 from "../assets/physics3.jpeg";

import chem1 from "../assets/chemestry.jpeg";
import chem2 from "../assets/chemestry2.jpeg";

import other1 from "../assets/computer.jpeg";
import other2 from "../assets/cooking.jpeg";

// Categories
const galleryCategories = [
  {
    name: "Physics Experiments",
    images: [physics1, physics2, physics3],
  },
  {
    name: "Chemistry Experiments",
    images: [chem1, chem2],
  },
  {
    name: "Other Experiments",
    images: [other1, other2],
  },
];

const Academics: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [currentCategory, setCurrentCategory] = useState(0);

  const category = galleryCategories[currentCategory];

  return (
    <section className="py-16 mt-8">
      <div className="max-w-6xl mx-auto px-4 text-center">

        {/* TITLE */}
        <h2 className="text-4xl font-bold mb-4 text-primary">
          Academics Gallery
        </h2>

        <p className="text-gray-600 mb-10">
          Explore student experiments and learning moments.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {galleryCategories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentCategory(idx);
                setPhotoIndex(0);
              }}
              className={`px-4 py-2 rounded-full border transition ${
                currentCategory === idx
                  ? "bg-black text-white"
                  : "bg-white text-black"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {category.images.map((img, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden cursor-pointer"
              onClick={(e) => {
                e.stopPropagation(); // ✅ FIX GLITCH / REDIRECT ISSUE
                setPhotoIndex(idx);
                setLightboxOpen(true);
              }}
            >
              <img
                src={img}
                alt="gallery"
                className="w-full h-60 object-cover hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>

        {/* LIGHTBOX */}
        {lightboxOpen && (
          <Lightbox
            mainSrc={category.images[photoIndex]}
            nextSrc={
              category.images[(photoIndex + 1) % category.images.length]
            }
            prevSrc={
              category.images[
                (photoIndex + category.images.length - 1) %
                  category.images.length
              ]
            }
            onCloseRequest={() => setLightboxOpen(false)}
            onMovePrevRequest={() =>
              setPhotoIndex(
                (photoIndex + category.images.length - 1) %
                  category.images.length
              )
            }
            onMoveNextRequest={() =>
              setPhotoIndex((photoIndex + 1) % category.images.length)
            }
          />
        )}

      </div>
    </section>
  );
};

export default Academics;
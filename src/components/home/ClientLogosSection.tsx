import React from "react";
import Image from "next/image";

interface ClientLogo {
  src: string;
  alt: string;
  rounded?: boolean;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { src: "/clients/club.jpg", alt: "Tamizh Robotics Club logo", rounded: true },
  { src: "/clients/nura.jpg", alt: "Nura Robotics logo", rounded: true },
  { src: "/clients/qeltrava.jpg", alt: "Qeltrava logo" },
  { src: "/clients/srec.png", alt: "SREC logo" },
  { src: "/clients/ttrc.jpg", alt: "TTRC Store logo" },
  { src: "/clients/yoi.jpg", alt: "YOI Robotics Laboratory LLP logo" },
  { src: "/clients/ait.jpg", alt: "Adithya Institute of Technology logo" },
  { src: "/clients/bonifon.png", alt: "Bonifon logo", rounded: true },
];

export function ClientLogosSection({
  className = "",
  showTopBorder = true,
}: {
  className?: string;
  showTopBorder?: boolean;
}) {
  return (
    <section
      aria-labelledby="clients-collaborations-heading"
      className={`bg-white py-14 sm:py-16 lg:py-20 ${
        showTopBorder ? "border-t border-slate-200" : ""
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2
          id="clients-collaborations-heading"
          className="text-center text-2xl sm:text-3xl font-extrabold text-[#002B66] font-heading tracking-tight mb-10 sm:mb-12"
        >
          Clients &amp; Collaborations
        </h2>

        <ul className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 items-center gap-x-6 gap-y-8 sm:gap-x-8 xl:gap-x-6">
          {CLIENT_LOGOS.map((logo) => (
            <li
              key={logo.src}
              className="group flex items-center justify-center"
            >
              <div className="relative w-full h-14 sm:h-16 max-w-[140px]">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 44vw, (max-width: 1280px) 22vw, 140px"
                  className={`object-contain transition-transform duration-200 ease-out group-hover:scale-105 ${
                    logo.rounded ? "rounded-md" : ""
                  }`}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";
import Image from "next/image";
import logo1 from "@/public/logo1.png";
import logo2 from "@/public/logo2.png";
import logo3 from "@/public/logo3.png";
import logo4 from "@/public/logo4.png";

const logos = [logo1, logo2, logo3, logo4];

export default function PartnerSlider() {
  return (
    <section className="bg-white py-20">
      <h2 className="text-center text-2xl font-bold text-gray-800 mb-10">
        Nos Partenaires et Soutiens
      </h2>

      <div
        className="slider mx-auto"
        style={{
          // @ts-ignore
          "--width": "180px",
          "--height": "100px",
          "--quantity": logos.length,
        }}
      >
        <div className="list">
          {logos.map((logo, i) => (
            <div
              className="item"
              key={i}
              style={
                {
                  "--position": i + 1,
                } as React.CSSProperties
              }
            >
              <Image
                src={logo}
                alt={`Logo ${i + 1}`}
                width={180}
                height={100}
                className="object-contain hover:grayscale-0 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

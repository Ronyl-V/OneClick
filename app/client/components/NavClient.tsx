"use client";

import Link from "next/link";
import SmartText from "@/components/SmartText";

const NavBarLetters = () => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        padding: "1rem 4rem",
        zIndex: 1000, // **très haut pour être au-dessus**
        pointerEvents: "none", // pour que clic passe à la navbar dessous
        display: "flex",
        justifyContent: "center",
        gap: "3rem",
        fontSize: "1.2rem",
        fontWeight: "bold",
        cursor: "default",
        userSelect: "none",
      }}
    >
      <Link href="/client" style={{ pointerEvents: "auto" }}>
        <SmartText text="Home" />
      </Link>
      <Link href="/service" style={{ pointerEvents: "auto" }}>
        <SmartText text="Services" />
      </Link>
      <Link href="/contact" style={{ pointerEvents: "auto" }}>
        <SmartText text="Contact" />
      </Link>
    </div>
  );
};

export default NavBarLetters;

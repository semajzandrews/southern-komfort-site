"use client";

import dynamic from "next/dynamic";

const Navigation = dynamic(() => import("./Navigation"), { ssr: false });
const Hero        = dynamic(() => import("./Hero"),       { ssr: false });
const Menu        = dynamic(() => import("./Menu"),       { ssr: false });
const Vibes       = dynamic(() => import("./Vibes"),      { ssr: false });
const About       = dynamic(() => import("./About"),      { ssr: false });
const Hours       = dynamic(() => import("./Hours"),      { ssr: false });
const Footer      = dynamic(() => import("./Footer"),     { ssr: false });

export default function ClientLayout() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Menu />
        <Vibes />
        <About />
        <Hours />
      </main>
      <Footer />
    </>
  );
}

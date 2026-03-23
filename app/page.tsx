"use client";

import LiquidEther from "@/components/LiquidEther";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <div className="pointer-events-none absolute inset-0">
        <LiquidEther
          className="h-full w-full"
          colors={["#4f46e5", "#ec4899", "#22d3ee"]}
          autoDemo
          autoSpeed={0.45}
          autoIntensity={1.2}
          takeoverDuration={0.5}
          resolution={0.35}
          mouseForce={10}
          isViscous={true}
          viscous={16}
          iterationsViscous={12}
          iterationsPoisson={12}
        />
      </div>
      <div className="absolute inset-0 bg-black/40" />
      <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
          Hi, I’m [Your Name]
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-100/90 sm:text-xl">
          I build modern web experiences in Next.js, TypeScript, and Tailwind CSS.
          Explore my portfolio below and lets make something awesome.
        </p>
        <div className="mt-10 grid w-full gap-3 sm:grid-cols-3">
          <a href="#projects" className="rounded-xl bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/20">
            Projects
          </a>
          <a href="#about" className="rounded-xl bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/20">
            About
          </a>
          <a href="#contact" className="rounded-xl bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/20">
            Contact
          </a>
        </div>
      </main>
    </div>
  );
}

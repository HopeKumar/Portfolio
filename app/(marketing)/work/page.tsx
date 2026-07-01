import React from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { getProjects } from "@/lib/services/projectService";
import ProjectCard from "@/components/ui/ProjectCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work | BusinessOS",
  description: "A selection of custom platforms, smart automated databases, and responsive client hubs built to optimize business velocity.",
  openGraph: {
    title: "Work | BusinessOS",
    description: "A selection of custom platforms, smart automated databases, and responsive client hubs built to optimize business velocity.",
    url: "https://businessos.com/work",
    type: "website",
  },
};

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden pt-32 pb-24">
      {/* Background Volumetric Fog Ring (Static) */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.05] blur-[120px] pointer-events-none z-0" />
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Intro */}
        <div className="max-w-3xl mb-24">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4 block">
            Case Studies
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            Engineered for high performance.
          </h1>
          <p className="text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            A selection of custom platforms, smart automated databases, and responsive client hubs built to optimize business velocity.
          </p>
        </div>

        {/* Portfolio List */}
        <div className="flex flex-col gap-24">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-32 rounded-3xl bg-[#10161B] border border-white/8 p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-white">Let&apos;s build your system.</h3>
            <p className="text-sm text-[#B9C6D2] max-w-xl leading-relaxed">
              We design custom platforms to solve specific operational issues and scale seamlessly. Reach out to discuss your requirements.
            </p>
          </div>
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-1.5 font-bold">
              Start Your Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}

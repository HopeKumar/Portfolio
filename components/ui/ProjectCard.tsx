"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, TrendingUp } from "lucide-react";
import { Project } from "@/lib/services/projectService";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative rounded-[32px] border border-white/8 bg-[#141B21] overflow-hidden flex flex-col lg:grid lg:grid-cols-12 gap-8 p-6 md:p-10 hover:border-cyan-accent/20 transition-all duration-350 shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
      {/* Image Column */}
      <Link href={`/work/${project.slug}`} className="lg:col-span-5 relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black/40 border border-white/5 block">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.02] transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent pointer-events-none" />
      </Link>

      {/* Copy/Meta Details Column */}
      <div className="lg:col-span-7 flex flex-col justify-between relative z-10">
        <div className="flex flex-col gap-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent px-3 py-1 rounded-full border border-cyan-accent/15 bg-cyan-accent/[0.03]">
              {project.category}
            </span>
            <span className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-cyan-accent" />
              {project.timeline}
            </span>
          </div>

          {/* Title & Overview */}
          <div>
            <Link href={`/work/${project.slug}`}>
              <h3 className="text-2xl md:text-3xl font-black text-[#F8FAFC] group-hover:text-cyan-accent transition-colors duration-300 leading-tight">
                {project.title}
              </h3>
            </Link>
            <p className="text-xs text-gray-400 mt-1 font-semibold">{project.overview}</p>
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px] leading-relaxed text-[#B9C6D2] border-t border-white/5 pt-4">
            <div>
              <span className="text-white font-extrabold uppercase text-[9px] tracking-widest block mb-1">Challenge</span>
              <p className="line-clamp-3">{project.challenge}</p>
            </div>
            <div>
              <span className="text-cyan-accent/80 font-extrabold uppercase text-[9px] tracking-widest block mb-1">Solution</span>
              <p className="line-clamp-3">{project.solution}</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span key={tech} className="text-[10px] font-bold text-[#D7E1E8] bg-white/5 px-2.5 py-1 rounded-full border border-white/8">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Outcome Stats & Callouts */}
        <div className="mt-6 pt-5 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-[65%]">
            <span className="text-[9px] text-gray-500 font-extrabold uppercase tracking-wider">Business Outcome</span>
            <div className="flex items-center gap-2 text-cyan-accent">
              <TrendingUp className="w-4 h-4" />
              <span className="text-lg font-black tracking-tight leading-none">
                {project.impact}
              </span>
            </div>
          </div>

          {/* Actions Links */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={`/work/${project.slug}`}
              className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-cyan-accent hover:text-black flex items-center justify-center border border-white/8 hover:border-transparent text-xs font-bold uppercase tracking-wider transition-all duration-300 transform active:scale-95"
            >
              View Case Study
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

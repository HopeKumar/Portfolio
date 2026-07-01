import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { getProjectBySlug, getProjects } from "@/lib/services/projectService";
import { ArrowLeft, ExternalLink, Calendar, CheckCircle2 } from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const project = await getProjectBySlug(p.slug);
  
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | BusinessOS Case Study`,
    description: project.overview,
    openGraph: {
      title: `${project.title} | BusinessOS Case Study`,
      description: project.overview,
      images: [project.image],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.overview,
      images: [project.image],
    }
  };
}

// Ensure pages can be statically generated where possible
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function CaseStudyPage({ params }: Props) {
  const p = await params;
  const project = await getProjectBySlug(p.slug);
  
  if (!project) {
    notFound();
  }

  // Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.title,
    "description": project.overview,
    "image": `https://businessos.com${project.image}`,
    "creator": {
      "@type": "Organization",
      "name": "BusinessOS"
    }
  };

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden pt-32 pb-24">
      {/* Background Volumetric Fog Ring (Static) */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.05] blur-[120px] pointer-events-none z-0" />
      <Navbar />

      {/* JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Back Link */}
        <Link href="/work" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-accent transition-colors font-semibold mb-12 group">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to all work
        </Link>

        {/* Hero */}
        <header className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent px-3 py-1 rounded-full border border-cyan-accent/15 bg-cyan-accent/[0.03]">
              {project.category}
            </span>
            <span className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-cyan-accent" />
              {project.timeline}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-6">
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl text-[#B9C6D2] font-semibold leading-relaxed max-w-3xl">
            {project.overview}
          </p>
        </header>

        {/* Featured Image */}
        <div className="w-full aspect-[16/9] md:aspect-[21/9] relative rounded-[32px] overflow-hidden bg-[#141B21] border border-white/8 mb-20 shadow-2xl">
          <Image
            src={project.image}
            alt={`${project.title} Featured Image`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24 pb-12 border-b border-white/10">
          <div>
            <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider block mb-2">Outcome</span>
            <span className="text-xl font-bold text-cyan-accent">{project.impact}</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider block mb-2">Key Metric</span>
            <span className="text-xl font-bold text-white">{project.metrics}</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider block mb-2">Timeline</span>
            <span className="text-xl font-bold text-white">{project.timeline}</span>
          </div>
          <div className="flex flex-col gap-3">
             <Link
                href={project.demo}
                target="_blank"
                className="px-4 py-2 rounded-full bg-white/5 hover:bg-cyan-accent hover:text-black flex items-center justify-center gap-2 border border-white/8 hover:border-transparent text-[10px] font-bold uppercase tracking-wider transition-all duration-300"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </Link>
          </div>
        </div>

        {/* Article Content */}
        <article className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-cyan-accent hover:prose-a:text-white prose-p:text-[#B9C6D2] prose-p:leading-relaxed">
          
          <h2 className="text-3xl mb-6">The Challenge</h2>
          <p className="mb-12">{project.challenge}</p>

          <h2 className="text-3xl mb-6">The Solution</h2>
          <p className="mb-12">{project.solution}</p>

          {project.architecture && (
            <>
              <h2 className="text-3xl mb-6">Architecture</h2>
              <p className="mb-12">{project.architecture}</p>
            </>
          )}

          <h3 className="text-2xl mt-16 mb-6">Technologies Used</h3>
          <div className="flex flex-wrap gap-3 mb-16 not-prose">
            {project.stack.map(tech => (
              <span key={tech} className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] bg-[#141B21] px-4 py-2 rounded-full border border-white/8 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-cyan-accent" />
                {tech}
              </span>
            ))}
          </div>

          {/* Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-20 mb-16 not-prose">
              <h3 className="text-2xl font-black mb-8 tracking-tight">Project Gallery</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.gallery.map((img, i) => (
                  <div key={i} className={`relative rounded-2xl overflow-hidden border border-white/8 bg-[#141B21] shadow-xl ${i === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'}`}>
                    <Image
                      src={img}
                      alt={`Gallery image ${i + 1}`}
                      fill
                      sizes={i === 0 ? "(max-width: 1024px) 100vw, 1024px" : "(max-width: 768px) 100vw, 500px"}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          
        </article>

        {/* CTA */}
        <div className="mt-32 pt-16 border-t border-white/10 text-center">
          <h3 className="text-3xl font-black mb-6">Ready to transform your operations?</h3>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full transition-all duration-300 transform active:scale-95"
          >
            Start Your Project
          </Link>
        </div>

      </main>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  PortfolioSection,
  ProjectItem,
  RECRUITER_BRIEF,
} from "@/data/portfolioData";
import TabHeader from "@/data/TabHeader";
import SectionRenderer from "@/data/SectionRenderer";

interface DocumentSheetProps {
  section: PortfolioSection;
}

const PROJECT_FILTERS = [
  "All",
  "ML / AI",
  "Full-Stack",
  "Mobile",
  "Utility",
] as const;

function getProjectThumbnail(project: ProjectItem) {
  for (const block of project.blocks ?? []) {
    if (block.images?.length) {
      return block.images[0];
    }
  }
  return null;
}

export default function DocumentSheet({ section }: DocumentSheetProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [prevSectionId, setPrevSectionId] = useState(section.id);
  const scrollRef = useRef<HTMLDivElement>(null);

  if (prevSectionId !== section.id) {
    setPrevSectionId(section.id);
    setSelectedProject(null);
    setActiveFilter("All");
  }

  // Scroll the notebook paper back to the top whenever the tab or selected project changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [section.id, selectedProject]);

  const projects = section.projects ?? [];
  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const nextProject =
    selectedProject && projects.length > 1
      ? projects[
          (projects.findIndex((p) => p.id === selectedProject.id) + 1) %
            projects.length
        ]
      : null;

  return (
    <div
      className="relative flex-1 flex flex-col w-full md:h-full bg-[#FFF9E6] text-[#2D2825] text-sm rounded-sm shadow-xl border border-[#E6D5B8] overflow-hidden"
      lang="en"
    >
      {/* Left Margin Ring-Binder Holes (compact on mobile, full-size on desktop) */}
      <div className="absolute left-1.5 sm:left-3 md:left-4 top-4 bottom-4 flex flex-col justify-between py-1 pointer-events-none z-20">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 rounded-full shadow-inner transition-colors duration-300"
            style={{ backgroundColor: section.color }}
          />
        ))}
      </div>

      {/* Scrollable Inner Notebook Content (fixed & scrollable on desktop, natural & roomy on mobile) */}
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 md:overflow-y-auto dossier-scroll pl-6 sm:pl-11 md:pl-14 pr-3 sm:pr-6 md:pr-8 py-4 sm:py-6 md:py-7"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={section.id + (selectedProject ? selectedProject.id : "list")}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {/* PROJECT TAB — CASE-FILE CARDS OR DETAIL VIEW */}
            {section.id === "project" ? (
              !selectedProject ? (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b-2 border-[#3D322C]/20 pb-3 mb-6">
                    <div>
                      <h3 className="font-bold text-xl sm:text-2xl tracking-wider text-[#1A1817]">
                        PROJECT CASE FILES
                      </h3>
                      <p className="font-mono text-xs text-[#6B5F55] mt-0.5">
                        Select any case file to inspect architecture, role &amp;
                        screenshots
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                      {PROJECT_FILTERS.map((filter) => (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setActiveFilter(filter)}
                          className={`px-2.5 py-1 rounded border transition-colors cursor-pointer ${
                            activeFilter === filter
                              ? "bg-[#27AA5E] text-white border-[#27AA5E]"
                              : "bg-[#F6EED5] text-[#3D322C] border-[#DFCFA7] hover:bg-[#EFE2BF]"
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                    {filteredProjects.map((proj) => {
                      const thumb = getProjectThumbnail(proj);
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => setSelectedProject(proj)}
                          className="group text-left rounded-md bg-[#FFFDF5] border border-[#E2D2A8] overflow-hidden shadow-sm hover:shadow-md hover:border-[#27AA5E] transition-all cursor-pointer flex flex-col justify-between"
                        >
                          <div>
                            {thumb && (
                              <div className="relative w-full aspect-[16/9] bg-[#EFE6CB] border-b border-[#E6D5B8] overflow-hidden">
                                <Image
                                  src={thumb.src}
                                  alt={thumb.alt}
                                  fill
                                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                />
                              </div>
                            )}
                            <div className="p-3 sm:p-4 pb-2">
                              <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#6B5F55] mb-1.5">
                                <span className="px-2 py-0.5 rounded bg-[#27AA5E]/15 text-[#1F8349] font-semibold">
                                  {proj.category}
                                </span>
                                <span>{proj.date}</span>
                              </div>
                              <h4 className="font-serif text-base font-bold text-[#1A1817] group-hover:text-[#27AA5E] transition-colors leading-snug break-words">
                                {proj.shortTitle ?? proj.title}
                              </h4>
                              <p className="mt-1.5 text-xs text-[#4A423D] leading-relaxed">
                                {proj.pitch}
                              </p>
                              {proj.metric && (
                                <p className="mt-2 font-mono text-[11px] text-[#1F8349] font-medium">
                                  ★ {proj.metric}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="px-3 sm:px-4 py-3 mt-2 border-t border-[#E6D5B8]/70 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1">
                              {proj.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="px-1.5 py-0.5 rounded bg-[#F3E9CB] font-mono text-[11px] text-[#3D322C]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <span className="font-mono text-xs font-bold text-[#27AA5E]">
                              Open File →
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                // Individual Project Case Study View
                <div className="pb-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="text-xs font-mono font-bold text-[#27AA5E] hover:underline mb-4 inline-block cursor-pointer"
                  >
                    ← Back to Project Case Files
                  </button>

                  <div className="border-b-2 border-[#3D322C]/20 pb-4 mb-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#1A1817] leading-snug">
                        {selectedProject.title}
                      </h3>
                      {(selectedProject.githubUrl ||
                        selectedProject.liveUrl) && (
                        <div className="flex gap-2 font-mono text-xs">
                          {selectedProject.githubUrl && (
                            <a
                              href={selectedProject.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded bg-[#1A1817] text-white hover:opacity-90"
                            >
                              GitHub ↗
                            </a>
                          )}
                          {selectedProject.liveUrl && (
                            <a
                              href={selectedProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded bg-[#27AA5E] text-white hover:opacity-90"
                            >
                              Live Demo ↗
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Recruiter Metadata Grid */}
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-mono bg-[#F6EED5] p-3 rounded border border-[#E6D5B8]">
                      <div>
                        <span className="text-[#7A6B5D] block text-[10px]">
                          ROLE
                        </span>
                        <strong className="text-[#1A1817]">
                          {selectedProject.role}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[#7A6B5D] block text-[10px]">
                          TIMELINE
                        </span>
                        <strong className="text-[#1A1817]">
                          {selectedProject.date}
                        </strong>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-[#7A6B5D] block text-[10px]">
                          CATEGORY
                        </span>
                        <strong className="text-[#1A1817]">
                          {selectedProject.category}
                        </strong>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#F3E9CB] border border-[#E2D2A8] font-mono text-xs text-[#3D322C]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {selectedProject.metric && (
                      <div className="mt-3 px-3 py-2 rounded bg-[#27AA5E]/10 border-l-4 border-[#27AA5E] font-mono text-xs text-[#1F8349] font-medium">
                        ★ {selectedProject.metric}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 font-serif text-sm sm:text-base leading-relaxed text-[#332E2B] my-4">
                    {selectedProject.blocks?.map((block, i) => (
                      <SectionRenderer key={block.id ?? i} block={block} />
                    ))}
                  </div>

                  {nextProject && (
                    <div className="mt-8 pt-4 border-t border-[#3D322C]/20 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(nextProject)}
                        className="font-mono text-xs font-bold text-[#27AA5E] hover:underline cursor-pointer"
                      >
                        Next Case File:{" "}
                        {nextProject.shortTitle ?? nextProject.title} →
                      </button>
                    </div>
                  )}
                </div>
              )
            ) : (
              <div className="pb-4">
                <TabHeader
                  title={section.title}
                  date={section.date}
                  prodi={section.prodi}
                  tags={section.tags}
                />

                {/* Recruiter Stack & Quick Facts Box on Experience Tab */}
                {section.id === "experience" && (
                  <div className="mb-8 rounded-md bg-[#F6EED5] border border-[#E2D2A8] p-4">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#A82C2C] mb-3">
                      Stack &amp; Quick Facts (For Recruiters)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono text-[#332E2B]">
                      {RECRUITER_BRIEF.map((row) => (
                        <div
                          key={row.label}
                          className={
                            row.label === "Logistics" ? "sm:col-span-2" : ""
                          }
                        >
                          <strong className="text-[#1A1817]">
                            {row.label}:
                          </strong>{" "}
                          {row.value}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.blocks?.map((block, i) => (
                  <SectionRenderer key={block.id ?? i} block={block} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle bottom paper-scroll fade cue on desktop */}
      <div className="hidden md:block pointer-events-none absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-[#FFF9E6] to-transparent z-10" />
    </div>
  );
}

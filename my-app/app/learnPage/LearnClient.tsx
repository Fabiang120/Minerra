// This file focuses on use state, onclick, filtering array etc
"use client";
import { useState } from "react";
import type { learnResources as learnTable} from "@/app/db/schema";
import type { InferSelectModel } from "drizzle-orm";
import { getSafeUrl } from "@/app/utils/getSafeUrl";

type LearnResource = InferSelectModel<typeof learnTable>;
type LearnClientProps = {
  resources: LearnResource[];
};

export default function LearnClient({resources} : LearnClientProps){
  const experience = ["All", "Basics", "Intermediate", "Advanced", "Research"];
  const [selectedExperience, setSelectedExperience] = useState("All");

  const handleSelectedExperience = (exp: string) => {
    setSelectedExperience(exp);
  };

  // Read from Learning Resources has id, title, resourcetype, difficulty, url

  const filteredlearnings = resources.filter((l) => {
    const matchesExperience = selectedExperience === "All" || l.difficulty === selectedExperience;
    return matchesExperience;
  });

  const getTypeColor = (type: string) => {
    if (type.toLowerCase().includes("book") || type.toLowerCase().includes("guide")) return "text-success";
    if (type.toLowerCase().includes("paper") || type.toLowerCase().includes("thesis") || type.toLowerCase().includes("documentation")) return "text-muted-foreground";
    if (type.toLowerCase().includes("video")) return "text-gold";
    return "text-gold";
  };

  return (
    <div className="col-span-full min-w-0 flex flex-col gap-6 lg:col-start-4 lg:col-end-9 xl:col-start-4 xl:col-end-13">
      <div className="flex flex-wrap items-center gap-2">
        {experience.map((e) => {
          const active = selectedExperience === e;
          return (
            <button
              key={e}
              onClick={() => handleSelectedExperience(e)}
              className={`px-3.5 py-1.5 text-xs ring-1 ${active
                ? "bg-foreground text-background ring-foreground"
                : "bg-surface text-muted-foreground ring-border hover:text-foreground"
                }`}
            >
              {e}
            </button>
          );
        })}
      </div>
      <div className="col-span-full min-w-0 grid gap-4 sm:grid-cols-2 lg:col-start-4 lg:col-end-9 xl:col-start-4 xl:col-end-13">
        {filteredlearnings.map((l) => {
          const safeUrl = getSafeUrl(l.url);
          return (
            <a
              key={l.id}
              href={safeUrl}
              target={safeUrl ? "_blank" : undefined}
              rel={safeUrl ? "noopener noreferrer" : undefined}
              className="flex flex-col bg-surface p-6 ring-1 ring-border transition-transform hover:bg-surface-elevated hover:-translate-y-0.5 hover:cursor-pointer"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="bg-background px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-gold ring-1 ring-border">
                  {l.difficulty}
                </span>
                <span className={`text-xs font-semibold uppercase tracking-wider ${getTypeColor(l.resourceType)}`}>
                  {l.resourceType}
                </span>
              </div>
              <h3 className="text-base font-medium">{l.title}</h3>
              <p className="mt-2 text-sm">{l.description}</p>
              <div className="mt-5 flex-1 flex items-end justify-start">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground/80">
                  Open Resource
                  <svg viewBox="0 0 20 20" fill="currentColor" className="size-3.5">
                    <path fillRule="evenodd" d="M7.21 4.47a.75.75 0 011.06 0l5 5a.75.75 0 010 1.06l-5 5a.75.75 0 11-1.06-1.06L11.69 10 7.21 5.53a.75.75 0 010-1.06z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  )
}
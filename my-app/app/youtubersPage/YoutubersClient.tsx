"use client"
import type { InferSelectModel } from "drizzle-orm";
import type { youtubers as youtubersTable } from "@/app/db/schema";
import { getSafeUrl } from "@/app/utils/getSafeUrl";
type Youtubers = InferSelectModel<typeof youtubersTable>;

type YoutuberClientProps = {
  youtubers: Youtubers[];
};

export default function Youtubers({youtubers} : YoutuberClientProps ) {
  return (<div className="col-span-full min-w-0 grid gap-4 md:grid-cols-2 xl:grid-cols-3 lg:col-start-4 lg:col-end-9 xl:col-start-4 xl:col-end-13">
    {youtubers.map((y) => {
      const safeUrl = getSafeUrl(y.channelUrl);
      return (
        <a
          key={y.name}
          href={safeUrl}
          target={safeUrl ? "_blank": undefined}
          rel={safeUrl ? "noopener noreferrer" : undefined}
          className="flex flex-col justify-between bg-surface rounded-2xl p-6 ring-1 ring-border transition-transform hover:bg-surface-elevated hover:-translate-y-0.5 hover:cursor-pointer"
        >
          <div className="flex flex-col items-start gap-3">
            <div className="flex justify-between items-center w-full">
              <div className="grid size-10 place-items-center rounded-lg bg-[#ff0000]/15 text-[#ff5252] ring-1 ring-[#ff0000]/30">
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M23 7.5a4 4 0 00-2.8-2.83C18.4 4 12 4 12 4s-6.4 0-8.2.67A4 4 0 001 7.5 41.6 41.6 0 00.5 12 41.6 41.6 0 001 16.5a4 4 0 002.8 2.83C5.6 20 12 20 12 20s6.4 0 8.2-.67A4 4 0 0023 16.5 41.6 41.6 0 0023 7.5zM9.75 15.5v-7l6 3.5-6 3.5z" />
                </svg>
              </div>
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                {y.subCount}K subs
              </span>
            </div>
            <h3 className="text-base font-medium">{y.name}</h3>
            <p className="text-sm">{y.description}</p>
          </div>

          <div className="mt-5 flex items-center gap-1 text-xs font-medium text-foreground/80">
            Watch on YouTube
            <svg viewBox="0 0 20 20" fill="currentColor" className="size-3.5">
              <path
                fillRule="evenodd"
                d="M7.21 4.47a.75.75 0 011.06 0l5 5a.75.75 0 010 1.06l-5 5a.75.75 0 11-1.06-1.06L11.69 10 7.21 5.53a.75.75 0 010-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </a>
      );
    })}
  </div>
  );
}
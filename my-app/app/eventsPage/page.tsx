import { events } from "@/app/db/schema";
import { db } from "@/app/db";
import { asc } from "drizzle-orm";
import { getSafeUrl } from "@/app/utils/getSafeUrl";

export default async function Events() {
  const { id, title, year, startDate, endDate, location, description, eventUrl } = events;
  const allevents = await db
    .select({ id, title, year, startDate, endDate, location, description, eventUrl })
    .from(events)
    .orderBy(asc(events.year));
  return (
    <section className="px-4 pt-12 pb-24 mt-8 grid gap-6 sm:grid-cols-4 md:grid-cols-8 md:px-6 md:pt-16 xl:grid-cols-12">
      <div className="col-span-full flex flex-col mb-6 gap-4 lg:mr-3 lg:px-3 lg:col-start-1 lg:col-end-4 lg:mb-0">
        <h4 className="text-xs font-medium tracking-[0.15em] text-gold uppercase">AROUND THE WORLD</h4>
        <h1>Mining events.</h1>
        <p className="mt-2 max-w-[44ch]">Conferences, summits and meetups worth your flight. We update this calendar quarterly.</p>
        <a
          href="mailto:hello@hashrate.dev"
          className="w-fit inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-medium text-foreground ring-1 ring-border hover:ring-white/15"
        >
          Submit an event
        </a>
      </div>
      <div className="col-span-full min-w-0 grid gap-3 lg:col-start-4 lg:col-end-9 xl:col-start-4 xl:col-end-13">
        {allevents.map((e) => {
          const safeUrl = getSafeUrl(e.eventUrl);
          return (
            <a
              key={e.title}
              href={safeUrl}
              target={safeUrl ? "_blank" : undefined}
              rel={safeUrl ? "noopener noreferrer" : undefined}
              className="group flex items-stretch gap-5 rounded-2xl bg-surface p-5 ring-1 ring-border transition-all hover:-translate-y-0.5 hover:bg-surface-elevated hover:cursor-pointer hover:ring-white/15"
            >
              <div className="grid w-fit px-6 shrink-0 place-items-center rounded-xl bg-background ring-1 ring-border">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{e.startDate.split(' ')[0]}</div>
                <div className="text-xl font-medium tabular-nums text-foreground">{e.startDate.split(' ')[1]}</div>
              </div>
              <div className="min-w-0 flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h5 className="font-medium text-foreground">{e.title}</h5>
                  <span className="text-xs text-muted-foreground">{e.startDate} – {e.endDate}, {e.year}</span>
                </div>
                <div className="text-sm text-muted-foreground flex items-center">
                  {e.location}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{e.description}</p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
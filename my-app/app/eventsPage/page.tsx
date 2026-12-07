export default function Events() {
  type Event = {
    name: string;
    year: number;
    startDate: string;
    endDate: string;
    location: string;
    description: string;
  };

  const events: Event[] = [
    {
      name: "Mining Disrupt",
      year: 2026,
      startDate: "Jul 21",
      endDate: "Jul 23",
      location: "Miami, Florida, USA",
      description:
        "The largest global Bitcoin mining expo featuring ASIC manufacturers, hosting providers, and immersion cooling vendors.",
    },
    {
      name: "Bitcoin 2026 — Mining Stage",
      year: 2026,
      startDate: "May 27",
      endDate: "May 29",
      location: "Las Vegas, Nevada, USA",
      description:
        "Dedicated proof-of-work track covering grid stabilization, hashrate derivatives, and Stratum V2 decentralization.",
    },
    {
      name: "Energy & Mining Summit",
      year: 2026,
      startDate: "Oct 14",
      endDate: "Oct 15",
      location: "Austin, Texas, USA",
      description:
        "Technical summit focused on flare-gas mitigation, ERCOT curtailment strategies, and behind-the-meter data centers.",
    },
    {
      name: "Empower: Energizing Bitcoin",
      year: 2027,
      startDate: "Mar 10",
      endDate: "Mar 11",
      location: "Houston, Texas, USA",
      description:
        "Conference uniting energy producers, utilities, and industrial Bitcoin miners on grid-scale compute infrastructure.",
    },
  ];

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
        {events.map((e) => {
          return (
            <div
              key={e.name}
              className="group flex items-stretch gap-5 rounded-2xl bg-surface p-5 ring-1 ring-border transition-all hover:-translate-y-0.5 hover:bg-surface-elevated hover:cursor-pointer hover:ring-white/15"
            >
              <div className="grid w-fit px-6 shrink-0 place-items-center rounded-xl bg-background ring-1 ring-border">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{e.startDate.split(' ')[0]}</div>
                <div className="text-xl font-medium tabular-nums text-foreground">{e.startDate.split(' ')[1]}</div>
              </div>
              <div className="min-w-0 flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h5 className="font-medium text-foreground">{e.name}</h5>
                  <span className="text-xs text-muted-foreground">{e.startDate} – {e.endDate}, {e.year}</span>
                </div>
                <div className="text-sm text-muted-foreground flex items-center">
                  {e.location}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{e.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
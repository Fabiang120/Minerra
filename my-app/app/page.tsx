import { count, eq} from "drizzle-orm";
import { miners, vendors } from "@/app/db/schema";
import { db } from "@/app/db";


const [vendorCount, asicCount] = await Promise.all([
  db.$count(vendors),
  db.$count(miners, eq(miners.type, "Asic")),
]);

const stats = [
  { label: "Vendors verified", value: vendorCount },
  { label: "Rejected this year", value: "0" },
  { label: "ASIC models tracked", value: asicCount },
];



export default function Home() {
  return (
    <section className="relative overflow-hidden px-6 pt-20 pb-24">
      <div className="mx-auto max-w-7xl text-center">
        <h1 className="mx-auto mb-8 max-w-[22ch] text-5xl font-semibold">
          Verified mining hardware, without the noise or scams.
        </h1>
        <p className="mx-auto mb-16 max-w-[56ch]">
          Minerra is a personally verified directory of real ASIC suppliers, honest hardware data, and clear guides for people starting out.
        </p>

        <div className="relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-surface outline-1 -outline-offset-1 outline-border md:aspect-21/9">
          <img
            src="./image.png"
            alt="Premium bitcoin ASIC mining hardware in studio lighting"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
        </div>

        <dl className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-px overflow-hidden rounded-2xl bg-border ring-1 ring-border sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-background p-6 text-left">
              <dd className="text-xl font-medium tabular-nums md:text-3xl">
                {s.value}
              </dd>
              <dt className="mt-1 uppercase">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
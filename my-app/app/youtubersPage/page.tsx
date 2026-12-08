import { db } from "@/app/db";
import { youtubers } from "@/app/db/schema";
import { asc } from "drizzle-orm";
import YoutubersClient from "./YoutubersClient";

export default async function Youtubers() {
  const { id, name, description, subCount, channelUrl } = youtubers;
  const allyoutubers = await db.select({ id, name, description, subCount, channelUrl }).from(youtubers)
  return (
    <section className="px-4 pt-12 pb-24 mt-8 grid sm:grid-cols-4 md:grid-cols-8 md:px-6 md:pt-16 xl:grid-cols-12 gap-6">
      <div className="col-span-full lg:mr-3 lg:px-3 lg:col-start-1 lg:col-end-4 xl:col-start-1 xl:col-end-4 flex flex-col mb-6 lg:mb-0 gap-4">
        <h4 className="text-xs font-medium tracking-[0.15em] text-gold uppercase">HAND-PICKED</h4>
        <h1>Bitcoin creators.</h1>
        <p className="mt-2 max-w-[44ch]">
          Top creators covering ASIC mining hardware, node operations, market dynamics, and protocol engineering.
        </p>
      </div>
      <YoutubersClient youtubers={allyoutubers}/>
    </section>
  );
}
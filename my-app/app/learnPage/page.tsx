// This file will render from neon, and anything else
import { db } from "@/app/db";
import { learnResources } from "@/app/db/schema";
import { asc } from "drizzle-orm";
import LearnClient from "./LearnClient";


export default async function Learn() {
  const { id, title, resourceType, description, difficulty, url } = learnResources;
  const resources = await db
    .select({ id, title, resourceType, description, difficulty, url })
    .from(learnResources)
    .orderBy(asc(learnResources.id));
  return (
    <section className="px-4 pt-12 pb-24 mt-8 grid sm:grid-cols-4 md:grid-cols-8 md:px-6 md:pt-16 xl:grid-cols-12 gap-6">
      <div className="col-span-full lg:mr-3 lg:px-3 lg:col-start-1 lg:col-end-4 xl:col-start-1 xl:col-end-4 flex flex-col mb-6 lg:mb-0 gap-4">
        <h4 className="text-xs font-medium tracking-[0.15em] text-gold uppercase">LEARN BITCOIN</h4>
        <h1>Start here.</h1>
        <p className="mt-2 max-w-[44ch]">Hand-picked, open-access resources that explain Bitcoin honestly, from the absolute basics to advanced monetary thesis material and protocol internals.</p>
      </div>
      <LearnClient resources={resources}/>
    </section>
  );
}
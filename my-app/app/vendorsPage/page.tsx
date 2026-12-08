// Vendors and countries from a database, vendor names, vendor description, country, trust, payment, country, 
import { vendors } from "@/app/db/schema";
import { db } from "@/app/db/index";
import VendorsClient from "./VendorsClient";

export default async function Vendors() {
  const { id, name, description, country, region, paymentMethods, trustTier } = vendors;
  const allvendors = await db.select({ id, name, description, country, region, paymentMethods, trustTier }).from(vendors)
  return (
    <section className="px-4 pt-12 pb-24 mt-8 grid sm:grid-cols-4 md:grid-cols-8 md:px-6 md:pt-16 xl:grid-cols-12 gap-6">
      <div className="col-span-full flex flex-col mb-6 lg:px-3 lg:mr-3 lg:col-start-1 lg:col-end-4 xl:col-start-1 xl:col-end-4 lg:mb-0 gap-4">
        <h4 className="text-xs font-medium tracking-[0.15em] text-gold uppercase">Personally Verified</h4>
        <h1>Trusted vendors.</h1>
        <p className="mt-2 max-w-[44ch] max-w-lg:max-w-none">Directory of official distributors and resellers. Each is manually audited, we strike anyone who ships late, ghosts support, or misrepresents inventory.</p>
        <dl className="grid gap-px grid-cols-2 overflow-hidden rounded-2xl bg-border ring-1 ring-border">
          <div className="bg-background p-4">
            <dt className="uppercase">Vendors</dt>
            <dd className="tabular-nums font-medium">{allvendors.length}</dd>
          </div>
          <div className="bg-background p-4">
            <dt className="uppercase">Countries</dt>
            <dd className="mt-1 font-medium tabular-nums text-foreground">
              {new Set(allvendors.map((v) => v.country)).size}
            </dd>
          </div>
        </dl>
      </div>
      <VendorsClient vendors={allvendors} />
    </section>
  );
}
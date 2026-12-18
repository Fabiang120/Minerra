// import MinersClient from "./MinersClient";
// import { db } from "@/app/db";
// import { miners, coins} from "@/app/db/schema";
// import { desc } from "drizzle-orm";
// // Profit / Day = (Coins Mined Per Day x Coin USD Price) - Daily Electricity Cost
// export default async function Miners() {
//   const [allMiners, allCoins] = await Promise.all([
//     db.select().from(miners),
//     db.select().from(coins).orderBy(desc(coins.marketCap)),
//   ]);
//   return (
//     <MinersClient miners={allMiners} coins={allCoins}>
//       <h4 className="text-xs font-medium tracking-[0.15em] text-gold uppercase">
//         Profitability
//       </h4>
//       <h1>
//         ASIC miners.
//       </h1>
//       <p className="mt-2 max-w-[44ch]">
//         Every modern ASIC / CPU / GPU ranked by daily net profitability by your chosen kWh.
//       </p>
//     </MinersClient>
//   );
// }
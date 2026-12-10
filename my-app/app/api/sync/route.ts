// Profit / Day = (Coins Mined Per Day x Coin USD Price) - Daily Electricity Cost

// Need access to a database / backend with btc price, kwh avg
// Along with cryptocurrency types, and symbols
// Need the name of miners, hashrate, power, profit/day, status, algorithm,
// market_cat >= 5 mil and volume_24h >=50,000 and proof of work
import { db } from "@/app/db";
import { miners, coins } from "@/app/db/schema";
import { sql } from "drizzle-orm";

export default async function routes(){
  // Fetch only proof of work from https://api.coingecko.com/api/v3/coins/markets
  const allCoinsSymbols = new Set<string>();
  const coinRows : (typeof coins.$inferInsert)[] = [];
  let page = 1;
  let keepFetching = true;
  while (keepFetching) {
    const res = await fetch(`https://api.coingecko.com/api/v3/coins/markets?page=${page}`,
      {
        headers: { "x-cg-demo-api-key": process.env.GECKO_API_KEY! },
        cache: "no-store"
      }
    );
    // Fetch until the last coin received from coin gecko is <5mil market cap or coins received is less than <250 meaning we ran out of coins
    if (!res.ok) throw new Error(`Parent API error: ${res.status}`);
    const allcoins = await res.json();
    for (const coin of allcoins) {
      // Coin gecko returns in descending order of market cap but not total volume
      // Thats why there are two ifs here
      if (Number(coin.market_cap) >= 5000000) return;
      if (coin.current_price == null || Number(coin.total_volume) < 50000) continue;
      const symbol = coin.symbol.toUpperCase();
      if (allCoinsSymbols.has(symbol)) continue;
      allCoinsSymbols.add(symbol);
      coinRows.push({
        coingeckoId: coin.id,
        name: coin.name,
        symbol: symbol,
        image: coin.image ?? null,
        algorithm: null,
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h ?? null,
        change7d: coin.price_change_percentage_7d_in_currency ?? null,
        volume24h: coin.total_volume,
        marketCap: coin.market_cap,
        updatedAt: coin.last_updated ? new Date(coin.last_updated) : new Date(),
      });
      page++;
    }
  }
  if (coinRows.length > 0) {
    await db
      .insert(coins)
      // algorithm comes from what to mine later
      // Addd coin.price_cuange_percentage_7d_in_currency to query params
      .values(coinRows)
      // Do not include algorithm below or this will update in future algorith to null
      // Algorithm comes from whattomine
      .onConflictDoUpdate({
        target: coins.coingeckoId,
        set: {
          name: sql`excluded.name`,
          symbol: sql`excluded.symbol`,
          image: sql`excluded.image`,
          price: sql`excluded.price`,
          change24h: sql`excluded.change_24h`,
          change7d: sql`excluded.change_7d`,
          volume24h: sql`excluded.volume_24h`,
          marketCap: sql`excluded.market_cap`,
          updatedAt: sql`excluded.updated_at`,
        },
      });
  }

// Fetch whattomines hardware list once
// For each miner check if miner.ticker.toUpperCase() is in CoinGecko set
// If in set upsert it into miners database, if not in set skip coin not matching rules
}
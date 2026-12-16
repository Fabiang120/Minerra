// Profit / Day = (Coins Mined Per Day x Coin USD Price) - Daily Electricity Cost

// Need access to a database / backend with btc price, kwh avg
// Along with cryptocurrency types, and symbols
// Need the name of miners, hashrate, power, profit/day, status, algorithm,
// market_cap >= 1 mil and volume_24h >=50,000 and proof of work
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/app/db";
import { miners, coins } from "@/app/db/schema";
import { eq, notInArray, sql } from "drizzle-orm";
import { STATIC_CPUS } from "@/app/db/static-cpus";

async function syncCoins() {
  const allCoinsSymbols = new Set<string>();
  const coinRows: (typeof coins.$inferInsert)[] = [];
  let page = 1;
  fetchPages: while (true) {
    const res = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&category=proof-of-work-pow&order=market_cap_desc&per_page=250&page=${page}&price_change_percentage=7d`,
      {
        headers: { "x-cg-demo-api-key": process.env.GECKO_API_KEY! },
        cache: "no-store"
      }
    );
    // Fetch until the last coin received from coin gecko is <5mil market cap or coins received is less than <250 meaning we ran out of coins
    if (!res.ok) throw new Error(`Parent API error: ${res.status}`);
    const allcoins = await res.json();
    if (allcoins.length === 0) break;
    for (const coin of allcoins) {
      // Coin gecko returns in descending order of market cap but not total volume
      // Thats why there are two ifs here
      if (Number(coin.market_cap) < 1000000) break fetchPages;
      if (coin.current_price == null || Number(coin.total_volume) < 50000 || !coin.id || !coin.name || !coin.symbol) continue;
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
    }
    if (allcoins.length < 250) break;
    page++;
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
    const activeIds = coinRows.map((c) => c.coingeckoId);
    await db.delete(coins).where(notInArray(coins.coingeckoId, activeIds));
  }
  return {
    syncedCoins: coinRows.length,
    coinSymbols: allCoinsSymbols,
  };
}

// We have to verify that all hashrate are in H/s and not GH/s or MH/s
// Add the cpu miners via static arrays
async function syncMiners(coinSymbols: Set<string> | undefined) {
  // Fetch whattomines hardware list once
  // For each miner check if miner.ticker.toUpperCase() is in CoinGecko set
  // If in set upsert it into miners database, if not in set skip coin not matching rules

  // Query coins first before miners when doing miners query
  // Get approved ticker symbols from allCoinsSymbols if not in this set skip
  //Keep querying until allcoinsSymbols are filled
  // request coins, asics and gpus at the same time with api key
  // Update coins algorithm
  const minerRows: (typeof miners.$inferInsert)[] = [];
  let approvedCoinSymbols = coinSymbols;
  let approvedAlgorithms = new Set<string>();
  const algorithmUpdates: Promise<unknown>[] = [];
  if (!approvedCoinSymbols) {
    const existingCoins = await db.select({ symbol: coins.symbol }).from(coins);
    approvedCoinSymbols = new Set(existingCoins.map((c) => c.symbol.toUpperCase()));
  }
  const wtmHeaders = {
    Authorization: `Token ${process.env.WHAT_TO_MINE_KEY!}`,
  }
  const [coinsRes, asicsRes, gpusRes] = await Promise.all([
    fetch("https://whattomine.com/api/v1/coins", { headers: wtmHeaders, cache: "no-store" }),
    fetch("https://whattomine.com/api/v1/asics", { headers: wtmHeaders, cache: "no-store" }),
    fetch("https://whattomine.com/api/v1/gpus", { headers: wtmHeaders, cache: "no-store" }),
  ]);


  if (!coinsRes.ok || !asicsRes.ok || !gpusRes.ok) {
    throw new Error(`WhatToMine API error: ${coinsRes.status}/${asicsRes.status}/${gpusRes.status}`);
  }

  const [allcoins, allminers, allgpus] = await Promise.all([
    coinsRes.json(),
    asicsRes.json(),
    gpusRes.json(),
  ])
  // Map<algorithm, Map<ticker, yieldPerHash>>
  const algoCoinYields = new Map<string, Map<string, number>>();
  // Get algorithms from allcoins
  for (const wtmCoin of allcoins) {
    const ticker = wtmCoin.tag?.toUpperCase();
    const wtmCoinAlgorithm = wtmCoin.algorithm?.trim().toLowerCase();
    if (!ticker || !approvedCoinSymbols.has(ticker) || !wtmCoinAlgorithm) { continue; }
      // Need to insert algorithms into approved algorithms
      approvedAlgorithms.add(wtmCoinAlgorithm);
      // Add Algorithm to coin schema
      algorithmUpdates.push(
        db
        .update(coins)
        .set({
          algorithm: wtmCoinAlgorithm
        })
        .where(eq(coins.symbol, ticker))
      );
    // Find blocks the network mints in 24 hours, multiplying coins rewarded by seconds in day over seconds per block
    // Then calculate your miner's hashrate over network hashrate
    const nethash = Number(wtmCoin.nethash);
    const blockTime = Number(wtmCoin.block_time);
    const blockReward = Number(wtmCoin.block_reward24 ?? wtmCoin.block_reward);
    // We have to get fraction of network share our miner mines
    // Multiply this network share by blocks mined per day then multiply by block reward
    if (nethash > 0 && blockTime > 0 && blockReward > 0) {
      const yieldPerHash = ((86400 / blockTime) * blockReward) / nethash;
      if (!algoCoinYields.has(wtmCoinAlgorithm)) {
        algoCoinYields.set(wtmCoinAlgorithm, new Map());
      }
      algoCoinYields.get(wtmCoinAlgorithm)!.set(ticker, yieldPerHash);
    }
  }
  await Promise.all(algorithmUpdates);
  // Once you have approved algorithms go through asics and gpus and add them
  let seenAsicMinerIds = new Set<string>();
  for (const wtmAsic of allminers) {
    for (const algo of wtmAsic.algorithms ?? []) {
      const wtmAsicAlgorithm = algo.name?.trim().toLowerCase();
      if (!wtmAsicAlgorithm || !approvedAlgorithms.has(wtmAsicAlgorithm)) continue;
      const compositeId = `asic-${wtmAsic.id}-${wtmAsicAlgorithm}`;
      if (seenAsicMinerIds.has(compositeId)) continue;
      const coinYieldMap = algoCoinYields.get(wtmAsicAlgorithm);
      const coinsPerDay: Record<string, number> = {};
      const hashRate = Number(algo.hashrate);
      if (!Number.isFinite(hashRate) || hashRate <= 0) continue;
      const watts = Number(algo.power) || 0;
      if (coinYieldMap) {
        for (const [ticker, yieldPerHash] of coinYieldMap) {
          coinsPerDay[ticker] = hashRate * yieldPerHash;
        }
      }
      seenAsicMinerIds.add(compositeId);
      minerRows.push({
        whatToMineId: compositeId,
        // Get this from coins
        model: wtmAsic.model,
        // Need a second loop to loop through all the algorithms
        algorithm: wtmAsicAlgorithm,
        // Asic Route
        manufacturer: wtmAsic.manufacturer,
        release: wtmAsic.release_date,
        hashRate: hashRate,
        // Where do we get this
        hashRateUnits: "H/s",
        // Asic Route from algorihtm loop
        watts: watts,
        // Where?
        coinsPerDay: coinsPerDay,
        // self assign status ranking later
        type: "Asic",
      });
    }
  }

  let seenGpuMinerIds = new Set<string>();
  for (const wtmGpu of allgpus) {
    for (const algo of wtmGpu.algorithms ?? []) {
      const wtmGpuAlgorithm = algo.name?.trim().toLowerCase();
      if (!wtmGpuAlgorithm || !approvedAlgorithms.has(wtmGpuAlgorithm)) continue;
      const compositeId = `gpu-${wtmGpu.id}-${wtmGpuAlgorithm}`;
      if (seenGpuMinerIds.has(compositeId)) continue;
      const coinYieldMap = algoCoinYields.get(wtmGpuAlgorithm);
      const coinsPerDay: Record<string, number> = {};
      const hashRate = Number(algo.hashrate);
      if (!Number.isFinite(hashRate) || hashRate <= 0) continue;
      const watts = Number(algo.power) || 0;
      if (coinYieldMap) {
        for (const [ticker, yieldPerHash] of coinYieldMap) {
          coinsPerDay[ticker] = hashRate * yieldPerHash;
        }
      }
      seenGpuMinerIds.add(compositeId);
      minerRows.push({
        whatToMineId: compositeId,
        // Get this from Gpu Route
        model: wtmGpu.name,
        // Gpu Route
        algorithm: wtmGpuAlgorithm,
        // Gpu Route
        manufacturer: null,
        release: wtmGpu.release_date,
        hashRate: hashRate,
        // Self Assigned check later
        hashRateUnits: "H/s",
        // Gpu Route
        watts: watts,
        // Calculate Later On
        coinsPerDay: coinsPerDay,
        // self assign status ranking later
        type: "Gpu",
      });
    }
  }
  let seenCpuMinerIds = new Set<string>();
  for (const cpu of STATIC_CPUS) {
    for (const algo of cpu.algorithms) {
      const cpuAlgorithm = algo.name.trim().toLowerCase();
      if (!cpuAlgorithm || !approvedAlgorithms.has(cpuAlgorithm)) continue;
      const compositeId = `cpu-${cpu.id}-${cpuAlgorithm}`;
      if (seenCpuMinerIds.has(compositeId)) { continue; }
      const coinYieldMap = algoCoinYields.get(cpuAlgorithm);
      const coinsPerDay: Record<string, number> = {};
      if (coinYieldMap) {
        for (const [ticker, yieldPerHash] of coinYieldMap) {
          coinsPerDay[ticker] = algo.hashrate * yieldPerHash;
        }
      }
      seenCpuMinerIds.add(compositeId);
      minerRows.push({
        whatToMineId: compositeId,
        // Get this from Gpu Route
        model: cpu.model,
        // Gpu Route
        algorithm: cpuAlgorithm,
        // Gpu Route
        manufacturer: cpu.manufacturer,
        release: cpu.release,
        hashRate: algo.hashrate,
        // Self Assigned check later
        hashRateUnits: "H/s",
        // Gpu Route
        watts: algo.power,
        // Calculate Later On
        coinsPerDay: coinsPerDay,
        // self assign status ranking later
        type: "Cpu",
      });
    }
  }
  // At the end upload everything miners rows
  // Too many miners rows get uploaded so have to go in batches of 500 miners
  const Batch_Size = 500;
  for (let i = 0; i < minerRows.length; i += Batch_Size) {
    const batch = minerRows.slice(i, i + Batch_Size);
    await db
      .insert(miners)
      .values(batch)
      .onConflictDoUpdate({
        target: miners.whatToMineId,
        set: {
          model: sql`excluded.model`,
          algorithm: sql`excluded.algorithm`,
          manufacturer: sql`excluded.manufacturer`,
          release: sql`excluded.release`,
          hashRate: sql`excluded.hash_rate`,
          hashRateUnits: sql`excluded.hash_rate_units`,
          watts: sql`excluded.watts`,
          coinsPerDay: sql`excluded.coins_per_day`,
          type: sql`excluded.type`,
        },
      });
  }
  if (minerRows.length > 0) {
    const activeMinerIds = minerRows.map((m) => m.whatToMineId);
    await db.delete(miners).where(notInArray(miners.whatToMineId, activeMinerIds));
  }
  return { syncedMiners : minerRows.length };
}

// Get request for both miners and prices i.e whattomine and coingecko
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let syncedCoins = 0;
  let syncedMiners = 0;
  let coinSymbols: Set<string> | undefined;
  const target = request.nextUrl.searchParams.get("target");
  if (!target || target === "coins") {
    ({ syncedCoins, coinSymbols }  = await syncCoins());
  }
  if (!target || target === "miners") {
  ({ syncedMiners } = await syncMiners(coinSymbols));
  }
  return NextResponse.json({ syncedCoins, syncedMiners });
}
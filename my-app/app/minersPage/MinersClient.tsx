// To do
// Fix long float of profit/day
// When a user clicks for something only show that coin in top two
// Allow for multiple clicks of buttons for the coins
// Make pills bigger
// Make release day stay on one line always
// Make profit when it goes negative red
// Make cost negative and red 
"use client"
import { useMemo, useState, type ReactNode } from 'react';
import { miners as minersTable } from "@/app/db/schema";
import { coins as coinsTable } from "@/app/db/schema";
import type { InferSelectModel } from "drizzle-orm";

type Miners = InferSelectModel<typeof minersTable>
type Coins = InferSelectModel<typeof coinsTable>

interface MinersClientProps{
  miners: Miners[],
  coins: Coins[],
  children: ReactNode;
}
export default function MinersClient({ miners, coins, children }: MinersClientProps) {
  const [selectedCoin, setSelectedCoin] = useState("ALL");
  const [searchedMiner, setSearchedMiner] = useState("");
  const [kwhRate, setKwhRate] = useState(0.06);
  // Look up coins here
  const coinMap = useMemo(
    () => new Map(coins.map((c) => [c.symbol.toUpperCase(), c])),
    [coins]
  );
  
  const handleSearchedMiner = (miner: string) => {
    setSearchedMiner(miner);
  }
  const handleSelectedCoin = (coin: string) => {
    setSelectedCoin((prev) => (prev === coin ? "ALL" : coin));
  }


  // Join the coins and miners field here 
  const filteredMiners = useMemo(() => {
    const query = searchedMiner.toLowerCase();
    return miners
      .filter((m) => {
        const matchesCoin =
          selectedCoin === "ALL" || selectedCoin in m.coinsPerDay;
        const containedBool = m.model.toLowerCase().includes(query)
          || Object.keys(m.coinsPerDay).some((ticker) =>
            ticker.toLowerCase().includes(query)
          );
        return matchesCoin && containedBool;
      })
      .map((filteredm) => {
        const scoreCoins = Object.entries(filteredm.coinsPerDay)
          .map(
            ([ticker, dailyCoins]) => {
              const upper_Ticker = ticker.toUpperCase();
              const current_Coin = coinMap.get(upper_Ticker);
              const gross_Revenue = dailyCoins * (current_Coin?.price ?? 0);
              // Now we need 
              return { upper_Ticker, current_Coin, gross_Revenue }
            })
          .sort((coinJoin1, coinJoin2) => coinJoin2.gross_Revenue - coinJoin1.gross_Revenue);
        const bestCoin = scoreCoins[0];
        const topTwo = scoreCoins.slice(0, 2);
        const dailyPowerCost = (filteredm.watts / 1000) * 24 * kwhRate;
        const profit = bestCoin.gross_Revenue - dailyPowerCost;
        return {
          ...filteredm,
          dailyPowerCost,
          topTwo,
          profit,
        }
      })
      .sort((coinRevenueJoin1, coinRevenueJoin2) => coinRevenueJoin2.profit - coinRevenueJoin1.profit);
  }, [miners, coinMap, searchedMiner, selectedCoin, kwhRate]);
  

  const hashRateCalculator = (hashRate : number) => {
    const hashRateTypes = ["H/s", "kH/s", "MH/s", "GH/s", "TH/s", "PH/s"];
    if (!hashRate) { return "H/s"; };
    const exponent = Math.log10(hashRate);
    const index = Math.floor((exponent / 3));
    return hashRateTypes[index];
  }
  return (
    <section className="px-4 pt-12 pb-24 mt-8 grid sm:grid-cols-4 md:grid-cols-8 md:px-6 md:pt-16 xl:grid-cols-12 gap-6 xl:gap-8">
      <div className="col-span-full lg:px-3 lg:col-start-1 lg:mr-3 lg:col-end-4 xl:col-start-1 xl:col-end-4 flex flex-col mb-6 lg:mb-0 gap-4">
        {children}
        <div className="mt-2 flex items-center justify-start gap-6">
          <span className="bg-surface text-foreground font-medium text-xs rounded-lg py-2 px-3 ring-1 ring-border">BTC $64,281.00</span>
          <div className="inline-flex items-center justify-center gap-3 bg-surface text-foreground font-medium text-xs rounded-lg py-2 px-3 ring-1 ring-border">
            <label htmlFor="kwh-range">
              <input
                className="w-24 cursor-pointer accent-gold"
                type="range"
                id="kwh-range"
                min="0"
                max="0.50"
                value={kwhRate}
                step="0.01"
                onChange={(e) => {
                  const parsed = parseFloat(e.target.value);
                  setKwhRate(Number.isNaN(parsed) ? 0 : parsed);
                }}
              ></input>
            </label>
            <label htmlFor="kwh-number">
              <input
                id="kwh-number"
                className="cursor-pointer text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none mr-1"
                type="number"
                min="0"
                max="0.50"
                value={kwhRate}
                step="0.01"
                onChange={(e) => {
                  const parsed = parseFloat(e.target.value);
                  setKwhRate(Number.isNaN(parsed) ? 0 : parsed);
                }}
              ></input>
              kWh
            </label>
          </div>
        </div>
      </div>

      <div className="col-span-full min-w-0 flex flex-col gap-6 lg:col-start-4 lg:col-end-9 xl:col-start-4 xl:col-end-13">
        <div className="grid gap-x-1 gap-y-2 grid-cols-[repeat(auto-fill,minmax(90px,1fr))]">
          {coins.map((c) => {
            const active = selectedCoin === c.symbol.toUpperCase();
            const symbol = c.symbol;
            return (
              <button
                key={c.coingeckoId}
                onClick={() => handleSelectedCoin(c.symbol.toUpperCase())}
                className={`inline-flex items-center justify-center gap-2 py-2 px-4 rounded-2xl text-xs border ${active
                  ? "bg-foreground text-background border-foreground font-semibold"
                  : "bg-surface text-muted-foreground hover:text-foreground border-border"
                  }`}
              >
                {c.image && (
                  <img
                    src={c.image}
                    alt={c.symbol}
                    className="size-5 rounded-full object-cover"
                  />
                )}
                <span className="text-sm">{symbol}</span>
              </button>
            );
          })}
        </div>
        <div className="relative w-full">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            width="16"
            height="16"
            className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.45 4.39l3.08 3.08a.75.75 0 11-1.06 1.06l-3.08-3.08A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
          <input
            id="search-miner"
            aria-label="Search miners"
            className="bg-surface text-foreground placeholder:text-muted-foreground rounded-2xl w-full py-3 pl-9 pr-3 text-sm ring-1 ring-border"
            type="text"
            value={searchedMiner}
            onChange={(e) => handleSearchedMiner(e.target.value)}
            placeholder="Search miners"
          />
        </div>
        <div className="bg-surface overflow-x-auto rounded-2xl w-full">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface border-b border-border text-xs uppercase tracking-wider text-muted-foreground font-medium">
                <th className="py-4 px-4">TYPE</th>
                <th className="py-4 px-4">MODEL</th>
                <th className="py-4 px-4">RELEASE</th>
                <th className="py-4 px-4">TOP</th>
                <th className="py-4 px-4">PROFIT</th>
                <th className="py-4 px-4 hidden lg:table-cell">HASHRATE</th>
                <th className="py-4 px-4 hidden lg:table-cell">ALGORITHM</th>
                <th className="py-4 px-4 hidden lg:table-cell">COST</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filteredMiners.map((m) => {
                return (
                  <tr key={m.whatToMineId} className="hover:bg-surface-elevated/50 transition-colors">
                    <td className="py-4 px-4 tabular-nums">{m.watts}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        {/* <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold">
                          {m.image}
                        </span> */}
                        <div>
                          <div className="text-foreground">{m.model}</div>
                          {/* Do we add image, and coin name to miners? */}
                          {/* <div className="text-xs text-muted-foreground">{m.coin}</div> */}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">{m.release}</td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex w-max items-center -space-x-2">
                        {m.topTwo.map((coin) =>
                          coin.current_Coin?.image ? (
                            <img
                              key={coin.upper_Ticker}
                              src={coin.current_Coin.image}
                              alt={coin.upper_Ticker}
                              className="size-8 shrink-0 rounded-full object-cover ring-2 ring-surface"
                            />
                          ) : null
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-success tabular-nums">${m.profit.toFixed(2)} /day</td>
                    <td className="py-4 px-4 text-foreground hidden tabular-nums lg:table-cell">{m.hashRate}{hashRateCalculator(m.hashRate)}</td>
                    <td className="py-4 px-4 tabular-nums hidden lg:table-cell">{m.algorithm}</td>
                    <td className="py-4 px-4 tabular-nums hidden lg:table-cell">${(m.dailyPowerCost).toFixed(2)} /day</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
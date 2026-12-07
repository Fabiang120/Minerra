"use client";
import { useState } from "react";

// Database with crypto market cap, volume, gainers, losers
// Different coins, algorithms, price, 24h,7d, volume, indv market cap

export default function Prices() {
  const stats = [
    { label: "TOTAL MARKET CAP", value: "$1.32T" },
    { label: "24H Volume", value: "$34.61B" },
    { label: "GAINERS", value: "7" },
    { label: "LOSERS", value: "5" },
  ];

  type cryptocurrency = {
    Coin: string;
    description: string;
    Algorithm: string;
    Price: number;
    twentyfour: string;
    sevenday: string;
    volume: string;
    marketcap: string;
  };

  const cryptocurrencies: cryptocurrency[] = [
    {
      Coin: "Bitcoin",
      description: "BTC",
      Algorithm: "SHA-256",
      Price: 64281.0,
      twentyfour: "+2.4%",
      sevenday: "+5.1%",
      volume: "$24.6B",
      marketcap: "$1.26T",
    },
    {
      Coin: "Kaspa",
      description: "KAS",
      Algorithm: "kHeavyHash",
      Price: 0.165,
      twentyfour: "+4.2%",
      sevenday: "+12.8%",
      volume: "$142M",
      marketcap: "$4.1B",
    },
    {
      Coin: "Litecoin",
      description: "LTC",
      Algorithm: "Scrypt",
      Price: 68.4,
      twentyfour: "-0.8%",
      sevenday: "+1.2%",
      volume: "$310M",
      marketcap: "$5.1B",
    },
    {
      Coin: "Monero",
      description: "XMR",
      Algorithm: "RandomX",
      Price: 142.2,
      twentyfour: "-1.2%",
      sevenday: "+0.8%",
      volume: "$62M",
      marketcap: "$2.6B",
    },
    {
      Coin: "Zcash",
      description: "ZEC",
      Algorithm: "Equihash",
      Price: 31.5,
      twentyfour: "+0.5%",
      sevenday: "+3.4%",
      volume: "$48M",
      marketcap: "$510M",
    },
    {
      Coin: "Dash",
      description: "DASH",
      Algorithm: "X11",
      Price: 25.8,
      twentyfour: "+1.0%",
      sevenday: "-1.5%",
      volume: "$28M",
      marketcap: "$305M",
    },
    {
      Coin: "Kadena",
      description: "KDA",
      Algorithm: "Blake2S",
      Price: 0.58,
      twentyfour: "-2.1%",
      sevenday: "-4.3%",
      volume: "$12M",
      marketcap: "$165M",
    },
    {
      Coin: "Alephium",
      description: "ALPH",
      Algorithm: "Blake3",
      Price: 1.85,
      twentyfour: "+6.4%",
      sevenday: "+18.2%",
      volume: "$8M",
      marketcap: "$140M",
    },
    {
      Coin: "Radiant",
      description: "RXD",
      Algorithm: "SHA-512/256",
      Price: 0.0012,
      twentyfour: "-3.5%",
      sevenday: "+2.1%",
      volume: "$1.2M",
      marketcap: "$14M",
    },
  ];

  const [algorithms] = useState([
    "All",
    "SHA-256",
    "Equihash",
    "RandomX",
    "Scrypt",
    "kHeavyHash",
    "X11",
    "Blake2S",
    "Blake3",
    "SHA-512/256",
  ]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("All");
  const [searchedCoin, setSearchedCoin] = useState("");

  const handleSelectedAlgorithm = (Algorithm: string) => {
    setSelectedAlgorithm(Algorithm);
  };

  const filteredcryptocurrencies = cryptocurrencies.filter((c) => {
    const matchesAlgorithm =
      selectedAlgorithm === "All" || c.Algorithm === selectedAlgorithm;
    const query = searchedCoin.toLowerCase();
    const searchedAlgo =
      c.Coin.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query) ||
      c.Algorithm.toLowerCase().includes(query);
    return matchesAlgorithm && searchedAlgo;
  });

  return (
    <section className="px-4 pt-12 pb-24 mt-8 grid sm:grid-cols-4 md:grid-cols-8 md:px-6 md:pt-16 xl:grid-cols-12 gap-6">
      <div className="col-span-full lg:mr-3 lg:px-3 lg:col-start-1 lg:col-end-4 xl:col-start-1 xl:col-end-4 flex flex-col mb-6 lg:mb-0 gap-4">
        <h4 className="text-xs font-medium tracking-[0.15em] text-gold uppercase">
          LIVE MARKET
        </h4>
        <h1>Prices that matter to mining.</h1>
        <p className="mt-2 max-w-[44ch]">
          The cryptocurrencies most relevant to ASIC and GPU mining economics — with 24h and 7d motion, volume, market cap and per-algorithm filtering.
        </p>
        <dl className="grid grid-cols-2 gap-px overflow-hidden bg-border ring-1 ring-border">
          <div className="bg-background p-4">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap">
              Total market cap
            </dt>
            <dd className="mt-1 text-xl font-medium tabular-nums">
              {stats[0].value}
            </dd>
          </div>
          <div className="bg-background p-4">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap">
              24h volume
            </dt>
            <dd className="mt-1 text-xl font-medium tabular-nums">
              {stats[1].value}
            </dd>
          </div>
          <div className="bg-background p-4">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap">
              Gainers
            </dt>
            <dd className="mt-1 text-xl font-medium tabular-nums text-success">
              {stats[2].value}
            </dd>
          </div>
          <div className="bg-background p-4">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap">
              Losers
            </dt>
            <dd className="mt-1 text-xl font-medium tabular-nums text-destructive">
              {stats[3].value}
            </dd>
          </div>
        </dl>
      </div>
      <div className="col-span-full min-w-0 flex flex-col gap-6 lg:col-start-4 lg:col-end-9 xl:col-start-4 xl:col-end-13">
        <div className="flex flex-wrap gap-1.5">
          {algorithms.map((a) => {
            const active = selectedAlgorithm === a;
            return (
              <button
                key={a}
                onClick={() => handleSelectedAlgorithm(a)}
                className={`py-1.5 px-2 text-xs font-medium transition-colors border-border border ${active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-surface text-muted-foreground hover:text-foreground border-border"
                  }`}
              >
                {a}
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
            id="search-coin"
            aria-label="Search coin"
            className="bg-surface text-foreground placeholder:text-muted-foreground w-full py-3 pl-9 pr-3 text-sm ring-1 ring-border"
            type="text"
            value={searchedCoin}
            onChange={(e) => setSearchedCoin(e.target.value)}
            placeholder="Search coin name or ticker"
          />
        </div>

        <div className="bg-surface overflow-x-auto w-full">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-elevated border-b border-border text-xs uppercase tracking-wider text-muted-foreground font-medium">
                <th className="py-4 px-4 text-left w-10">#</th>
                <th className="py-4 px-4 text-left">COIN</th>
                <th className="py-4 px-4 text-left">ALGORITHM</th>
                <th className="py-4 px-4 text-right">PRICE</th>
                <th className="py-4 px-4 text-right">24H</th>
                <th className="py-4 px-4 text-right">7D</th>
                <th className="py-4 px-4 text-right">VOLUME</th>
                <th className="py-4 px-4 text-right">MARKET CAP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filteredcryptocurrencies.map((c, index) => (
                <tr
                  key={c.Coin}
                  className="hover:bg-surface-elevated/50 transition-colors"
                >
                  <td className="py-4 px-4 text-xs tabular-nums text-left">
                    {index + 1}
                  </td>
                  <td className="py-4 px-4 text-left whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold bg-border text-foreground shrink-0">
                        {c.description}
                      </span>
                      <div>
                        <div className="text-foreground font-medium leading-none mb-1">
                          {c.Coin}
                        </div>
                        <div className="text-xs text-muted-foreground leading-none">
                          {c.description}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-left whitespace-nowrap">
                    <span className="inline-block text-xs ring-1 ring-border bg-background px-2 py-0.5 rounded">
                      {c.Algorithm}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right text-foreground tabular-nums font-medium whitespace-nowrap">
                    ${
                      c.Price < 1
                      ? c.Price.toFixed(4)
                        : c.Price.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                  </td>
                  <td
                    className={`py-4 px-4 text-right tabular-nums whitespace-nowrap ${c.twentyfour.startsWith("+")
                        ? "text-emerald-400"
                        : "text-red-400"
                      }`}
                  >
                    {c.twentyfour}
                  </td>
                  <td
                    className={`py-4 px-4 text-right tabular-nums whitespace-nowrap ${c.sevenday.startsWith("+")
                        ? "text-emerald-400"
                        : "text-red-400"
                      }`}
                  >
                    {c.sevenday}
                  </td>
                  <td className="py-4 px-4 text-right tabular-nums whitespace-nowrap">
                    {c.volume}
                  </td>
                  <td className="py-4 px-4 text-right tabular-nums whitespace-nowrap">
                    {c.marketcap}
                  </td>
                </tr>
              ))}
              {filteredcryptocurrencies.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-8 text-center text-xs"
                  >
                    No coins match your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
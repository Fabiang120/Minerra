import { config } from "dotenv";
config({ path: ".env.local" });

import { db } from "./index";
import { vendors, learnResources, youtubers, events } from "./schema";

async function seed() {

  
  await db
    .insert(vendors)
    .values([
      {
        name: "Bitmain",
        description: "Direct ASIC manufacturer for Antminer hardware.",
        country: "China",
        region: "Asia",
        paymentMethods: ["Crypto", "Wire"],
        trustTier: "Trusted",
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(youtubers)
    .values([
      {
        name: "Davinci Jeremie",
        description:
          "Early Bitcoin pioneer (davincij15) analyzing price action, self-custody, and monetary freedom.",
        subCount: 923,
        channelUrl: "https://www.youtube.com/@davincij15",
      },
      {
        name: "Mark Moss",
        description:
          "Macroeconomic cycles, monetary history, and long-term Bitcoin game theory.",
        subCount: 835,
        channelUrl: "https://www.youtube.com/@1MarkMoss",
      },
      {
        name: "Anthony Pompliano",
        description:
          "Interviews with institutional investors, energy executives, and macro analysts on Bitcoin adoption.",
        subCount: 651,
        channelUrl: "https://www.youtube.com/@AnthonyPompliano",
      },
      {
        name: "VoskCoin",
        description:
          "ASIC hardware unboxings, residential mining setups, and live power draw and efficiency tests.",
        subCount: 645,
        channelUrl: "https://www.youtube.com/@VoskCoin",
      },
      {
        name: "MMCrypto",
        description:
          "Daily technical analysis, on-chain chart structures, and short-to-mid-term Bitcoin price setups.",
        subCount: 620,
        channelUrl: "https://www.youtube.com/@MMCryptoTube",
      },
      {
        name: "The Moon (Carl Runefelt)",
        description:
          "Daily Bitcoin market updates, breaking news coverage, and technical price patterns.",
        subCount: 613,
        channelUrl: "https://www.youtube.com/c/TheMoonCarl",
      },
      {
        name: "BTC Sessions",
        description:
          "Hands-on tutorials on full nodes (Umbrel, Start9), hardware wallets, and UTXO privacy.",
        subCount: 406,
        channelUrl: "https://www.youtube.com/@BTCSessions",
      },
      {
        name: "aantonop (Andreas Antonopoulos)",
        description:
          "Foundational talks on peer-to-peer consensus, protocol security, and open money systems.",
        subCount: 349,
        channelUrl: "https://www.youtube.com/@aantonop",
      },
      {
        name: "Red Panda Mining",
        description:
          "ASIC and GPU farm builds, immersion cooling setups, 240V power, and thermal management.",
        subCount: 294,
        channelUrl: "https://www.youtube.com/@RedPandaMining",
      },
      {
        name: "Bitcoin University (Matthew Kratter)",
        description:
          "Concise analysis of mining pool centralization, node validation, and network attack vectors.",
        subCount: 276,
        channelUrl: "https://www.youtube.com/@Bitcoin_University",
      },
      {
        name: "Bitcoin Magazine",
        description:
          "Keynote speeches, miner roundtables, industry interviews, and global conference coverage.",
        subCount: 261,
        channelUrl: "https://www.youtube.com/@BitcoinMagazine",
      },
      {
        name: "Natalie Brunell (Coin Stories)",
        description:
          "Long-form interviews on Bitcoin energy grids, monetary policy, and institutional adoption.",
        subCount: 245,
        channelUrl: "https://www.youtube.com/@nataliebrunell",
      },
      {
        name: "Swan Bitcoin",
        description:
          "In-depth discussions with Bitcoin Core contributors, macro strategists, and mining leaders.",
        subCount: 229,
        channelUrl: "https://www.youtube.com/@Swan_Bitcoin",
      },
      {
        name: "The Hobbyist Miner",
        description:
          "Home ASIC mining guides focusing on sound suppression boxes, CFM airflow, and breaker panels.",
        subCount: 176,
        channelUrl: "https://www.youtube.com/@TheHobbyistMiner",
      },
      {
        name: "Son of a Tech",
        description:
          "ASIC firmware flashing, power metering, algorithm benchmarks, and hardware repair.",
        subCount: 171,
        channelUrl: "https://www.youtube.com/@SonofaTech",
      },
      {
        name: "Simply Bitcoin",
        description:
          "Daily breakdowns covering mempool statistics, node counts, and network hash rate trends.",
        subCount: 129,
        channelUrl: "https://www.youtube.com/@SimplyBitcoin",
      },
      {
        name: "TFTC (Marty Bent)",
        description:
          "Interviews focused on stranded-gas mining, energy infrastructure, and Bitcoin freedom tech.",
        subCount: 101,
        channelUrl: "https://www.youtube.com/@TFTC",
      },
      {
        name: "Crypto Currently",
        description:
          "Market commentary, macro sentiment, and updates on ongoing Bitcoin market cycles.",
        subCount: 97,
        channelUrl: "https://www.youtube.com/@cryptocurrentlyYT",
      },
      {
        name: "Rabid Mining",
        description:
          "Hash rate efficiency testing, rig builds, undervolting, and small-scale mining experiments.",
        subCount: 82,
        channelUrl: "https://www.youtube.com/@RabidMining",
      },
      {
        name: "Crypto Kid",
        description:
          "Daily chart analysis, technical setups, and perspectives on emerging Bitcoin trends.",
        subCount: 68,
        channelUrl: "https://www.youtube.com/@cryptokid",
      },
      {
        name: "Braiins",
        description:
          "Stratum V2 protocol development, mining pool architecture, and Braiins OS autotuning firmware.",
        subCount: 45,
        channelUrl: "https://www.youtube.com/@BraiinsMining",
      },
      {
        name: "DJ Mines",
        description:
          "Commercial facility builds, containerized ASIC deployments, and 480V three-phase electrical work.",
        subCount: 42,
        channelUrl: "https://www.youtube.com/@DJMines",
      },
      {
        name: "Chasing Bitcoin",
        description:
          "ASIC hashboard troubleshooting, micro-soldering diagnostics, and power supply repairs.",
        subCount: 36,
        channelUrl: "https://www.youtube.com/@ChasingBitcoin",
      },
    ])
    .onConflictDoNothing();
  
  await db
    .insert(learnResources)
    .values([
      {
        title: "How Does Bitcoin Actually Work?",
        resourceType: "YouTube Video",
        description: "Visual guide to proof-of-work, hashes, and block history.",
        difficulty: "Basics",
        url: "https://youtu.be/bBC-nXj3Nag?si=p3qtlhTKLMAPpnLs",
      },
      {
        title: "How Bitcoin Works (Bitcoin.org)",
        resourceType: "Educational Guide",
        description: "Quick overview of wallets, transactions, and network basics.",
        difficulty: "Basics",
        url: "https://bitcoin.org/en/how-it-works",
      },
      {
        title: "How Open-Source Bitcoin Development Works",
        resourceType: "Educational Guide",
        description:
          "How Bitcoin Core's C++ codebase is stored on GitHub, reviewed, and maintained globally.",
        difficulty: "Basics",
        url: "https://bitcoincore.org/en/about/",
      },
      {
        title: "Public & Private Keys Explained",
        resourceType: "YouTube Video",
        description:
          "Simple breakdown of public keys, private keys, and digital signatures.",
        difficulty: "Basics",
        url: "https://www.youtube.com/watch?v=0CbjGaFoitQ",
      },
      {
        title: "How Bitcoin Mining Works",
        resourceType: "YouTube Video",
        description: "Beginner guide to puzzles, energy, and block rewards.",
        difficulty: "Basics",
        url: "https://www.youtube.com/watch?v=lHipE05v4jg",
      },
      {
        title: "Bitcoin Fees & Mempool Explained",
        resourceType: "YouTube Video",
        description:
          "Visual breakdown of mempool space, fee estimation, and unconfirmed transactions.",
        difficulty: "Basics",
        url: "https://www.youtube.com/watch?v=DW4_zDSufhQ",
      },
      {
        title: "Why Run a Full Node?",
        resourceType: "Educational Guide",
        description:
          "Understand validation vs mining and why non-mining nodes protect consensus.",
        difficulty: "Basics",
        url: "https://bitcoin.org/en/full-node",
      },
      {
        title: "Visualizing Mempool & Block Propagation",
        resourceType: "Tool Guide",
        description:
          "Live visual explorer for mempool transactions, blocks, and fees.",
        difficulty: "Basics",
        url: "https://mempool.space",
      },
      {
        title: "Bitcoin Whitepaper",
        resourceType: "Research Paper",
        description:
          "Satoshi's original proposal on consensus and double-spending.",
        difficulty: "Intermediate",
        url: "https://bitcoin.org/bitcoin.pdf",
      },
      {
        title: "Understanding Bitcoin Core Architecture",
        resourceType: "YouTube Video",
        description: "How P2P, mempool, and storage connect in bitcoind.",
        difficulty: "Intermediate",
        url: "https://www.youtube.com/watch?v=wLYdcH37phE",
      },
      {
        title: "Bitcoin Core Source Repository & Development",
        resourceType: "GitHub Repository",
        description:
          "Explore the open-source C++ codebase, pull requests, and commit history on GitHub.",
        difficulty: "Intermediate",
        url: "https://github.com/bitcoin/bitcoin",
      },
      {
        title: "Bitcoin Transactions & The UTXO Model",
        resourceType: "Educational Guide",
        description: "Deep dive into UTXOs, scripts, and transaction fees.",
        difficulty: "Intermediate",
        url: "https://river.com/learn/bitcoins-utxo-model/",
      },
      {
        title: "Bitcoin Developer Guide: Transactions",
        resourceType: "Technical Documentation",
        description:
          "Official spec on inputs, outputs, locking scripts, and sequence numbers.",
        difficulty: "Intermediate",
        url: "https://developer.bitcoin.org/devguide/transactions.html",
      },
      {
        title: "Bitcoin P2P Network Protocol",
        resourceType: "Technical Documentation",
        description:
          "Official guide on node discovery, version handshakes, and inventory relay.",
        difficulty: "Intermediate",
        url: "https://developer.bitcoin.org/devguide/p2p_network.html",
      },
      {
        title: "Hard Forks & Soft Forks Explained",
        resourceType: "Educational Guide",
        description:
          "How protocol upgrades, backward compatibility, and consensus rules work.",
        difficulty: "Intermediate",
        url: "https://bitcoin.org/en/posts/soft-forks-and-hard-forks",
      },
      {
        title: "Mastering Bitcoin (Open Source)",
        resourceType: "Technical Book",
        description:
          "Reference for keys, addresses, and transaction structures.",
        difficulty: "Advanced",
        url: "https://github.com/bitcoinbook/bitcoinbook",
      },
      {
        title: "Programming Bitcoin",
        resourceType: "Code Workshop",
        description:
          "Python guide to parsing raw blocks, scripts, and ECDSA signatures.",
        difficulty: "Advanced",
        url: "https://github.com/jimmysong/programmingbitcoin",
      },
      {
        title: "Bitcoin Script & Opcode Execution",
        resourceType: "Technical Guide",
        description:
          "Stack-based smart contract execution, scriptPubKey, and scriptSig verification.",
        difficulty: "Advanced",
        url: "https://learnmeabitcoin.com/technical/script",
      },
      {
        title: "LSM-Trees & LevelDB Storage Mechanics",
        resourceType: "Technical Guide",
        description:
          "LevelDB write amplification, compaction, MemTables, and SSTables.",
        difficulty: "Advanced",
        url: "https://www.usenix.org/system/files/conference/fast16/fast16-papers-lim.pdf",
      },
      {
        title: "UTXO Set Fragmentation & Chainlet Analysis",
        resourceType: "Research Paper",
        description: "UTXO bloat, dust outputs, and memory bottlenecks.",
        difficulty: "Advanced",
        url: "https://deic.uab.cat/~gnavarro/files/papers/2019.financial-crypto.pdf",
      },
      {
        title: "Security & Propagation Latency in Proof-of-Work",
        resourceType: "Research Paper",
        description:
          "Gervais et al. paper on block propagation delay, stale blocks, and network security.",
        difficulty: "Research",
        url: "https://eprint.iacr.org/2016/555.pdf",
      },
      {
        title:
          "Empirical Study on Bitcoin Core Performance and Decentralization",
        resourceType: "Honors Thesis",
        description:
          "UF Honors Thesis by Fabian Garcia (Me) on RAM limits (2GB–12GB), LevelDB I/O, and node validation.",
        difficulty: "Research",
        url: "/thesis.pdf",
      },
    ])
    .onConflictDoNothing();
  
  await db.insert(events).values([
    {
      title: "Bitcoin 2027",
      year: 2027,
      startDate: "July 15",
      endDate: "July 17",
      location: "Music City Center, Nashville, Tennessee",
      description: "BTC Inc global policy and leadership.",
      eventUrl: "https://conference.b.tc/",
    },
    {
      title: "Bitcoin Amsterdam",
      year: 2027,
      startDate: "TBA",
      endDate: "TBA",
      location: "Amsterdam, Netherlands",
      description: "BTC Inc European adoption and regulation.",
      eventUrl: "https://conference.b.tc/",
    },
    {
      title: "Bitcoin MENA",
      year: 2027,
      startDate: "TBA",
      endDate: "TBA",
      location: "Middle East & North Africa (TBA)",
      description: "BTC Inc sovereign wealth and energy.",
      eventUrl: "https://conference.b.tc/",
    },
    {
      title: "Bitcoin Hong Kong",
      year: 2027,
      startDate: "August 26",
      endDate: "August 27",
      location: "Hong Kong Convention Centre, Hong Kong",
      description: "BTC Inc institutional liquidity and finance.",
      eventUrl: "https://conference.b.tc/",
    },
    {
      title: "Bitcoin Japan",
      year: 2028,
      startDate: "February TBA",
      endDate: "February TBA",
      location: "Tokyo International Forum, Tokyo, Japan",
      description: "BTC Inc tech innovation and enterprise.",
      eventUrl: "https://conference.b.tc/",
    },
  ]).onConflictDoNothing();
}


seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
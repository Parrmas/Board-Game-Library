import React, { useEffect, useState } from "react";
import type { FetchResult } from "vite";
import XMLParser from "react-xml-parser";
import { parse } from "postcss";
import { useList } from "./hooks/useGames";

interface Game {
  id: string;
  rank?: number;
  thumbnail?: string;
  year?: number;
  name?: string;
}

interface FetchResponse {
  games: Game[];
}

const Sidebar = () => {
  const { games, loading, error } = useList(["452264", "429861"]);
  const years = Array.from(
    { length: new Date().getFullYear() - 1900 + 1 },
    (_, i) => new Date().getFullYear() - i,
  );
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [length, setLength] = useState<string[]>([
    // By Game length
    "By Game Length",
    "Quick (≤ 30 min)",
    "Medium (30–90 min)",
    "Long (90+ min)",
  ]);
  const [level] = useState<string[]>([
    // By Complexity Level
    "By Complexity Level",
    "Light / Family-Friendly",
    "Medium / Gateway+",
    "Heavy / Expert",
  ]);
  const [pCount] = useState<string[]>([
    // By Player Count
    "By Player Count",
    "Solo",
    "2 Players",
    "3–4 Players",
    "5–6 Players",
    "Large Groups (7+)",
  ]);
  const [mechanic] = useState<string[]>([
    // By Game Type or Mechanic
    "By Game Type or Mechanic",
    "Strategy / Eurogame",
    "Party Game",
    "Cooperative",
    "Competitive",
    "Deck-Building",
    "Worker Placement",
    "Area Control",
    "Deduction / Mystery",
    "Trading / Economic",
    "Bluffing / Social",
  ]);

  return (
    <div className="w-64 p-5 h-screen">
      <h1 className="text-2xl font-bold mb-10 mt-4">React Board Game</h1>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-semibold mb-3">Search Game</h2>
        </div>
        <input
          type="text"
          className="border-2 rounded px-2 sm:mb-0"
          placeholder="Search Game by Name"
        />
      </section>
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-semibold mb-3">Year Published</h2>
          <select
            value={selectedYear ?? ""}
            onChange={(e) =>
              setSelectedYear(e.target.value ? Number(e.target.value) : null)
            }
            className="w-full border border-gray-300 rounded px-2 py-2 dark:bg-[#1c1c1c] dark:text-white"
          >
            <option value="">Select a year</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </section>
      <section>
        <div className="mb-5 mt-4">
          <h2 className="text-xl font-semibold mb-3">Player Count</h2>
          <div>
            {pCount.map((pCount, index) => (
              <button
                key={index}
                className="block mb-2 px-4 py-2 w-full text-left border rounded hover:bg-gray-200"
              >
                {pCount}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-5 mt-4">
          <h2 className="text-xl font-semibold mb-3">Game Length</h2>
          <div>
            {length.map((length, index) => (
              <button
                key={index}
                className="block mb-2 px-4 py-2 w-full text-left border rounded hover:bg-gray-200"
              >
                {length}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-5 mt-4">
          <h2 className="text-xl font-semibold mb-3">Complexity</h2>
          <div>
            {level.map((level, index) => (
              <button
                key={index}
                className="block mb-2 px-4 py-2 w-full text-left border rounded hover:bg-gray-200"
              >
                {level}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-5 mt-4">
          <h2 className="text-xl font-semibold mb-3">Mechanic</h2>
          <div>
            {mechanic.map((mechanic, index) => (
              <button
                key={index}
                className="block mb-2 px-4 py-2 w-full text-left border rounded hover:bg-gray-200"
              >
                {mechanic}
              </button>
            ))}
          </div>
        </div>
        <button className="w-full mb-[4rem] py-2 bg-black text-white rounded mt-5">
          Reset Filters
        </button>
      </section>
    </div>
  );
};

export default Sidebar;

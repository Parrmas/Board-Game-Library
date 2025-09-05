import { parseGamesFromXML } from "../helpers/game";
import type { Game } from "../../types/Game";

export const fetchGames = async (gameIds: string[]): Promise<Game[]> => {
  if (!gameIds.length) return [];

  const idsParam = gameIds.join(",");
  const res = await fetch(
    `https://boardgamegeek.com/xmlapi2/thing?id=${idsParam}`,
  );

  const xml = await res.text();
  return parseGamesFromXML(xml); // returns Game[]
};

import { useState, useEffect, useRef } from "react";
import { fetchGames } from "../../../modules/services/game";
import type { Game } from "../../../types/Game";

export const useList = (ids: string[] = []) => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    const loadGames = async () => {
      try {
        const parsedGames = await fetchGames(ids);
        setGames(parsedGames);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadGames();
  }, [ids]);

  return { games, loading, error };
};

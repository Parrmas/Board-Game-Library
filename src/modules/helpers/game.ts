import XMLParser from "react-xml-parser";
import type { Game, PollSummary } from "../../types/Game";

export const parseGamesFromXML = (xmlText: string): Game[] => {
  const xml = new XMLParser().parseFromString(xmlText);
  const gameNodes = xml.children.filter(
    (n: any) => n.name === "item" && n.attributes.type === "boardgame",
  );

  return gameNodes.map((gameNode: any) => {
    const getChild = (name: string): any =>
      gameNode.children.find((c: any) => c.name === name);

    const getChildValue = (name: string): string | null => {
      const node = getChild(name);
      return node?.value ?? null;
    };

    const id = gameNode.attributes.id;
    const nameNode = gameNode.children.find(
      (c: any) => c.name === "name" && c.attributes.primary === "true",
    );
    const name = nameNode?.attributes?.value ?? getChildValue("name") ?? "";

    const year = Number(getChildValue("yearpublished")) || 0;
    const minPlayers = Number(getChildValue("minplayers")) || 0;
    const maxPlayers = Number(getChildValue("maxplayers")) || 0;
    const minPlaytime = Number(getChildValue("minplaytime")) || 0;
    const maxPlaytime = Number(getChildValue("maxplaytime")) || 0;
    const age = Number(getChildValue("minage")) || 0;

    const description = getChildValue("description") ?? "";
    const thumbnail = getChildValue("thumbnail") ?? "";
    const image = getChildValue("image") ?? "";

    // Collect link types
    const categories = gameNode.children
      .filter(
        (c: any) =>
          c.name === "link" && c.attributes.type === "boardgamecategory",
      )
      .map((c: any) => c.attributes.value);

    const mechanics = gameNode.children
      .filter(
        (c: any) =>
          c.name === "link" && c.attributes.type === "boardgamemechanic",
      )
      .map((c: any) => c.attributes.value);

    // Parse poll data: nested results
    const pollSummaries: PollSummary[] = gameNode.children
      .filter((c: any) => c.name === "poll")
      .flatMap((poll: any) => {
        const pollName = poll.attributes.name;
        const pollTitle = poll.attributes.title;
        const totalVotes = Number(poll.attributes.totalvotes);

        return poll.children
          .filter((r: any) => r.name === "results")
          .map((results: any) => ({
            name: pollName,
            title: pollTitle,
            totalVotes,
            resultCount: Number(
              results.attributes.numplayers || results.attributes.value || 0,
            ),
            details: results.children
              .filter((res: any) => res.name === "result")
              .map((res: any) => ({
                value: res.attributes.value,
                numvotes: Number(res.attributes.numvotes),
              })),
          }));
      });

    return {
      id,
      name,
      year,
      minPlayers,
      maxPlayers,
      minPlaytime,
      maxPlaytime,
      age,
      description,
      thumbnail,
      image,
      categories,
      mechanics,
      pollSummaries,
    };
  });
};

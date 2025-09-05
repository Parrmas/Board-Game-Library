export interface PollSummary {
  name: string;
  title: string;
  totalVotes: number;
  bestValue?: string;
  recommendedValue?: string;
  notRecommendedValue?: string;
}

export interface Game {
  name?: string;
  year?: number;
  minPlayers?: number;
  maxPlayers?: number;
  minPlaytime?: number;
  maxPlaytime?: number;
  age?: number;
  description?: string;
  thumbnail?: string;
  image?: string;
  categories: string[];
  mechanics: string[];
  pollSummaries: PollSummary[];
}

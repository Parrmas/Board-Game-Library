import { createContext, useContext, useState } from "react";
import ReachNode from "react";
interface FilterContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

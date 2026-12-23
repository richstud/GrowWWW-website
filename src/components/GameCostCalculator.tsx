import { CostCalculator, type CalcConfig } from "./AppCostCalculator";

/** Game development cost calculator (on /guides/game-development-cost-india). */
const GAME: CalcConfig = {
  id: "game-cost-calculator", title: "Game cost calculator", noun: "game",
  baseHours: 80, // game set-up, menus, sound, testing and store publishing
  platformLegend: "Where should the game run?",
  platforms: [
    { id: "android", label: "Android only", factor: 1 },
    { id: "both", label: "Android + iOS (Unity)", factor: 1.12 },
  ],
  defaultPlatform: "android",
  designLegend: "Art style",
  designs: [
    { id: "2d", label: "Clean 2D art", factor: 1 },
    { id: "3d", label: "3D or fully custom art", factor: 1.6 },
  ],
  defaultDesign: "2d",
  features: [
    { id: "levels", label: "Levels or game modes (up to 20)", hours: 40 },
    { id: "bots", label: "Play against the computer (bots)", hours: 30 },
    { id: "local", label: "Pass-and-play on one phone", hours: 12 },
    { id: "online", label: "Online multiplayer", hours: 120 },
    { id: "rooms", label: "Private rooms to play with friends", hours: 30 },
    { id: "chat", label: "In-game chat and emojis", hours: 20 },
    { id: "login", label: "Guest, Google or mobile login", hours: 16 },
    { id: "leaderboard", label: "Leaderboards and achievements", hours: 16 },
    { id: "rewards", label: "Daily rewards and spin wheel", hours: 16 },
    { id: "ads", label: "Ads (rewarded and banner)", hours: 12 },
    { id: "iap", label: "In-app purchases (coins, themes)", hours: 24 },
    { id: "tournaments", label: "Tournaments and events", hours: 40 },
    { id: "admin", label: "Admin panel and reports", hours: 60 },
    { id: "languages", label: "Hindi and other languages", hours: 12 },
  ],
  defaultFeatures: ["levels", "bots", "login", "ads"],
  note: "An estimate for a GrowWWW build of a free-to-play game, including testing and store publishing. Servers for online play and store fees are separate. Send your choices and we'll reply with a fixed quote.",
};

export default function GameCostCalculator() {
  return <CostCalculator cfg={GAME} />;
}

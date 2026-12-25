// Content for the GrowWWW app.
// The text lives in ../content.json, which is also published by every website build
// as https://www.growwww.in/app-feed.json. The app starts with the copy built into it,
// then swaps in the latest feed (see feed.ts), so content changes need no Play Store update.
import content from "../content.json";

export type Service = {
  id: string;
  name: string;
  formService: string; // matches the website form's service list
  short: string;
  intro: string;
  items: string[];
  link: string;
};
export type Notice = { text: string; href?: string; until?: string };
export type PlayApp = { name: string; id: string; kind: string; text: string; icon?: string };
export type Demo = { name: string; text: string };

// Mutable on purpose: applyFeed() replaces their contents in place.
export const CONTACT = { ...content.contact };
export const OFFICES = [...content.offices];
export const SOCIALS = [...content.socials];
export const SERVICES: Service[] = [...content.services];
export const ALGO_PLATFORMS = [...content.algoPlatforms];
export const ALGO_STEPS = [...content.algoSteps];
export const PROCESS = [...content.process];
export const BUDGETS = [...content.budgets];
export const FORM_SERVICES = [...content.formServices];
export const NOTICES: Notice[] = [...content.notices];
export const APPS: PlayApp[] = [...content.apps];
export const DEMOS: Demo[] = [...content.demos];

export const SUPABASE = {
  url: "https://aryvikihjbpedoytwkxc.supabase.co",
  // Public (publishable) key, the same one the website uses. Row-level security protects the data.
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyeXZpa2loamJwZWRveXR3a3hjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQzMjU1NTQsImV4cCI6MjEwOTkwMTU1NH0.m6dBIE2wRwfAhbe9Hii-6CGIUn-YSAA8jSzrkZpn5io",
};

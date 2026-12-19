// GrowWWW Supabase project. These are PUBLIC values (safe in the browser).
// Override with VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY in .env if you ever move projects.
// Kept apart from the Supabase library so public pages don't download it (only the admin panel does).
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://aryvikihjbpedoytwkxc.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyeXZpa2loamJwZWRveXR3a3hjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQzMjU1NTQsImV4cCI6MjEwOTkwMTU1NH0.m6dBIE2wRwfAhbe9Hii-6CGIUn-YSAA8jSzrkZpn5io";

/** Public URL for a file in a public storage bucket, or the value unchanged if it's already a URL/path. */
export const publicFileUrl = (bucket: string, pathOrUrl?: string | null) => {
  if (!pathOrUrl) return "";
  if (/^(https?:|data:|blob:|\/)/.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.replace(new RegExp(`^${bucket}/`), "");
  return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${clean.split("/").map(encodeURIComponent).join("/")}`;
};

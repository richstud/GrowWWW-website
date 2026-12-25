// Push notifications (Firebase Cloud Messaging, free) and the Google Play "update available" prompt.
// Everything here is optional: if a phone or plugin can't do it, the rest of the app carries on.
import { Capacitor } from "@capacitor/core";
import { PushNotifications } from "@capacitor/push-notifications";
import { AppUpdate, AppUpdateAvailability } from "@capawesome/capacitor-app-update";

const native = Capacitor.isNativePlatform();
const ASKED = "push:asked"; // "later" with a timestamp, or "done"
const OPENS = "app:opens";

/** Show a notification that arrives while the app is open (Android doesn't show those itself). */
function toast(title: string, body: string, url?: string) {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<b></b><span></span>`;
  el.querySelector("b")!.textContent = title;
  el.querySelector("span")!.textContent = body;
  el.addEventListener("click", () => { open(url); el.remove(); });
  document.body.appendChild(el);
  setTimeout(() => el.classList.add("in"), 20);
  setTimeout(() => { el.classList.remove("in"); setTimeout(() => el.remove(), 400); }, 6000);
}

/** Notification links: "#/contact" opens a screen in the app, "/offers/..." or https://... opens the website. */
function open(url?: string) {
  if (!url) return;
  if (url.startsWith("#/")) location.hash = url.slice(1);
  else if (url.startsWith("/")) window.location.href = "https://www.growwww.in" + url;
  else if (/^https:\/\//i.test(url)) window.location.href = url;
}

async function register() {
  await PushNotifications.createChannel({
    id: "offers", name: "Offers & updates", description: "New offers, services and project updates from GrowWWW", importance: 4,
  }).catch(() => { /* older Android */ });
  await PushNotifications.register();
}

async function listen() {
  await PushNotifications.addListener("pushNotificationReceived", (n) => {
    toast(n.title || "GrowWWW", n.body || "", (n.data as Record<string, string> | undefined)?.url);
  });
  await PushNotifications.addListener("pushNotificationActionPerformed", (a) => {
    open((a.notification.data as Record<string, string> | undefined)?.url);
  });
}

/** A short explanation first; the system "Allow notifications?" prompt only after the visitor taps Turn on. */
function askCard() {
  const el = document.createElement("div");
  el.className = "push-ask";
  el.innerHTML = `
    <b>Get offers and updates</b>
    <span>We'll only send things worth knowing: new offers, new services and replies about your project.</span>
    <div class="row"><button class="btn shine" data-a="yes">Turn on</button><button class="btn ghost" data-a="no">Not now</button></div>`;
  el.addEventListener("click", async (e) => {
    const a = (e.target as HTMLElement).closest("button")?.dataset.a;
    if (!a) return;
    el.remove();
    if (a === "no") { localStorage.setItem(ASKED, "later:" + Date.now()); return; }
    localStorage.setItem(ASKED, "done");
    const p = await PushNotifications.requestPermissions().catch(() => null);
    if (p?.receive === "granted") await register();
  });
  document.body.appendChild(el);
  setTimeout(() => el.classList.add("in"), 20);
}

export async function startPush() {
  if (!native) return;
  try {
    const opens = Number(localStorage.getItem(OPENS) || "0") + 1;
    localStorage.setItem(OPENS, String(opens));
    await listen();
    const perm = await PushNotifications.checkPermissions();
    if (perm.receive === "granted") { await register(); return; }
    if (perm.receive === "denied") return; // respect the choice; they can turn it on in phone settings
    const asked = localStorage.getItem(ASKED) || "";
    const laterAt = asked.startsWith("later:") ? Number(asked.slice(6)) : 0;
    const waitOver = !laterAt || Date.now() - laterAt > 7 * 864e5; // ask again after a week at most
    if (asked !== "done" && waitOver) setTimeout(askCard, opens > 1 ? 4000 : 20000); // first visit: let them look around first
  } catch { /* notifications unavailable on this phone */ }
}

/** If Google Play has a newer version, offer it with Play's own update screen. */
export async function checkUpdate() {
  if (!native || Capacitor.getPlatform() !== "android") return;
  try {
    const info = await AppUpdate.getAppUpdateInfo();
    if (info.updateAvailability !== AppUpdateAvailability.UPDATE_AVAILABLE) return;
    const el = document.createElement("div");
    el.className = "update-bar";
    el.innerHTML = `<span>A new version of the GrowWWW app is ready.</span><button class="btn shine">Update</button>`;
    el.querySelector("button")!.addEventListener("click", async () => {
      el.remove();
      if (info.immediateUpdateAllowed) await AppUpdate.performImmediateUpdate().catch(() => AppUpdate.openAppStore());
      else await AppUpdate.openAppStore();
    });
    document.body.appendChild(el);
  } catch { /* not installed from Play, or offline */ }
}

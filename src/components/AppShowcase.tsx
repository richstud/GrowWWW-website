import content from "../../mobile-app/content.json";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import { Link } from "react-router-dom";

/** Apps GrowWWW has published on Google Play, plus demo apps. Same list the GrowWWW app shows. */
type PlayApp = { name: string; id: string; kind: string; text: string; icon?: string };
type Demo = { name: string; text: string };

const apps = content.apps as PlayApp[];
const demos = content.demos as Demo[];
const playUrl = (id: string) => `https://play.google.com/store/apps/details?id=${encodeURIComponent(id)}`;

export default function AppShowcase() {
  return (
    <section className="px-4 py-14">
      <div className="container mx-auto max-w-7xl">
        <h2 className="font-display text-3xl md:text-4xl">Live on Google Play</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Published under the GrowWWW developer account. Tap any app to see it on the Play Store.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((a) => (
            <li key={a.id}>
              <a
                href={playUrl(a.id)}
                target="_blank"
                rel="noopener"
                className="flex h-full gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/60"
              >
                {a.icon ? (
                  <img
                    src={`${a.icon}=s128-rw`}
                    alt=""
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-16 flex-none rounded-2xl bg-muted object-cover"
                  />
                ) : (
                  <span className="grid h-16 w-16 flex-none place-items-center rounded-2xl bg-muted text-2xl">{a.name[0]}</span>
                )}
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-primary">{a.kind}</span>
                  <span className="mt-1 block font-semibold leading-snug">{a.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{a.text}</span>
                  <span className="mt-2 block text-sm font-medium text-primary">Get it on Google Play</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-display text-3xl md:text-4xl">Demo apps we can show you</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Ready-made bases we customise with your name, logo and features, so your app launches sooner.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((d) => (
            <li key={d.name} className="rounded-2xl border border-dashed border-border p-5">
              <span className="block font-semibold">{d.name}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{d.text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link to="/contact" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">
            Ask for a demo
          </Link>
          <GooglePlayBadge height={44} />
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, ExternalLink, Pencil, Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { ChipsInput, ConfirmDelete, Field, ImageUpload, Panel, inputCls, slugify } from "./shared";
import { mdToHtml, readingMinutes } from "@/lib/markdown.js";
import type { Post } from "@/lib/posts";

// The posts table isn't in the generated Supabase types yet.
const db = supabase as unknown as { from: (t: "posts") => ReturnType<typeof supabase.from> };

const CATEGORIES = ["Algo updates", "SEBI & NSE rules", "Broker API changes", "Backtests", "How-to"];
const empty = {
  id: "", title: "", slug: "", seo_title: "", excerpt: "", body: "", cover_url: "",
  category: "Algo updates", tags: [] as string[], is_published: false,
};

const HELP = `## A heading
Plain paragraphs. **Bold**, *italic*, [a link](/tools).

- A bullet
- Another bullet

1. A numbered step

> A short quote or note`;

/** Admin: write, edit and publish Algo updates posts (/algo-updates/<slug>). */
export function PostsPanel() {
  const qc = useQueryClient();
  const { toast } = useToast();
  const [form, setForm] = useState(empty);
  const [showForm, setShowForm] = useState(false);
  const [preview, setPreview] = useState(false);
  const editing = !!form.id;

  const { data = [] } = useQuery({
    queryKey: ["admin-posts"],
    queryFn: async () => {
      const { data, error } = await db.from("posts").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as unknown as Post[];
    },
  });
  const refresh = () => ["admin-posts", "posts", "post"].forEach((k) => qc.invalidateQueries({ queryKey: [k] }));
  const set = <K extends keyof typeof empty>(k: K, v: (typeof empty)[K]) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return toast({ title: "Add a title and the post text", variant: "destructive" });
    const { id, ...rest } = form;
    const payload = {
      ...rest,
      slug: slugify(form.slug || form.title).slice(0, 90),
      seo_title: form.seo_title.trim() || null,
      excerpt: form.excerpt.trim() || form.body.replace(/[#>*_`[\]()-]/g, "").replace(/\s+/g, " ").trim().slice(0, 155),
      cover_url: form.cover_url || null,
    };
    const { error } = editing ? await db.from("posts").update(payload as never).eq("id", id) : await db.from("posts").insert(payload as never);
    if (error) return toast({ title: "Couldn't save", description: error.message.includes("duplicate") ? "That URL is already used by another post - change the URL slug." : error.message, variant: "destructive" });
    toast({
      title: editing ? "Post updated" : "Post saved",
      description: form.is_published ? `Live now at /algo-updates/${payload.slug}. Google gets the ready-made page after the next site build and Deploy.` : "Saved as a draft (not public).",
    });
    setForm(empty);
    setShowForm(false);
    setPreview(false);
    refresh();
  };

  const togglePublish = async (p: Post) => {
    const { error } = await db.from("posts").update({ is_published: !p.is_published } as never).eq("id", p.id);
    if (error) return toast({ title: "Couldn't update", description: error.message, variant: "destructive" });
    refresh();
  };
  const remove = async (id: string) => {
    const { error } = await db.from("posts").delete().eq("id", id);
    if (error) return toast({ title: "Couldn't delete", description: error.message, variant: "destructive" });
    toast({ title: "Post deleted" });
    refresh();
  };
  const edit = (p: Post) => {
    setForm({
      id: p.id, title: p.title, slug: p.slug, seo_title: p.seo_title || "", excerpt: p.excerpt || "", body: p.body || "",
      cover_url: p.cover_url || "", category: p.category, tags: p.tags || [], is_published: p.is_published,
    });
    setShowForm(true);
    setPreview(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr] [&>*]:min-w-0">
      {showForm ? (
        <Panel title={editing ? "Edit post" : "New post"}>
          <form onSubmit={save} className="space-y-4">
            <Field label="Title *" hint="Specific and honest: what changed, for whom, from when. E.g. 'Zerodha's static IP rule: what changes for your bot from 1 April'.">
              <input className={inputCls} value={form.title} maxLength={110} onChange={(e) => set("title", e.target.value)} required />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="URL slug" hint={`growwww.in/algo-updates/${slugify(form.slug || form.title) || "..."}`}>
                <input className={inputCls} value={form.slug} placeholder="made from the title" onChange={(e) => set("slug", e.target.value)} />
              </Field>
              <Field label="Category">
                <select className={inputCls} value={form.category} onChange={(e) => set("category", e.target.value)}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Google title (optional)" hint={`${(form.seo_title || form.title).length}/60 characters. Leave empty to use the title.`}>
              <input className={inputCls} value={form.seo_title} maxLength={70} onChange={(e) => set("seo_title", e.target.value)} />
            </Field>
            <Field label="Summary" hint={`${form.excerpt.length}/155. Shown under the title and in Google. Leave empty to use the first lines.`}>
              <textarea className={inputCls} rows={2} maxLength={200} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
            </Field>
            <ImageUpload bucket="posts" label="Cover image" value={form.cover_url} onChange={(v) => set("cover_url", v)} hint="Wide image, 1200 x 675 or bigger, no clutter. Helps posts appear in Google Discover." />
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">Post text *</span>
                <div className="flex gap-2">
                  <Button type="button" size="sm" variant={preview ? "outline" : "default"} onClick={() => setPreview(false)}>Write</Button>
                  <Button type="button" size="sm" variant={preview ? "default" : "outline"} onClick={() => setPreview(true)}>Preview</Button>
                </div>
              </div>
              {preview ? (
                <div className="post-body min-h-[20rem] rounded-xl border border-border p-5" dangerouslySetInnerHTML={{ __html: mdToHtml(form.body) }} />
              ) : (
                <textarea className={`${inputCls} min-h-[20rem] font-mono text-sm`} value={form.body} onChange={(e) => set("body", e.target.value)} placeholder={HELP} />
              )}
              <p className="mt-1 text-xs text-muted-foreground">{form.body.split(/\s+/).filter(Boolean).length} words · {readingMinutes(form.body)} min read. Formatting: ## heading, **bold**, - bullet, 1. step, [link](/tools).</p>
            </div>
            <Field label="Tags" hint="A few search phrases, e.g. static IP, Zerodha API, SEBI">
              <ChipsInput value={form.tags} onChange={(v) => set("tags", v)} suggestions={["SEBI", "NSE", "Zerodha API", "static IP", "options", "backtest", "Nifty", "Bank Nifty"]} />
            </Field>
            <p className="rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground">
              Keep it educational: facts, rules and how-tos. No buy/sell calls, targets or "tips" - giving those publicly needs SEBI Research Analyst registration.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-sm"><Switch checked={form.is_published} onCheckedChange={(v) => set("is_published", v)} /> Published</label>
              <Button type="submit">{editing ? "Save changes" : "Save post"}</Button>
              <Button type="button" variant="outline" onClick={() => { setForm(empty); setShowForm(false); }}>Cancel</Button>
            </div>
          </form>
        </Panel>
      ) : (
        <Panel title="Algo updates posts" actions={<Button size="sm" onClick={() => { setForm(empty); setShowForm(true); }}><Plus className="mr-1 h-4 w-4" /> New post</Button>}>
          {!data.length ? (
            <p className="text-sm text-muted-foreground">No posts yet. Click "New post" to write the first one.</p>
          ) : (
            <ul className="divide-y divide-border">
              {data.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{p.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.is_published ? "Published" : "Draft"} · {p.category} · {new Date(p.published_at || p.updated_at).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  {p.is_published && (
                    <a href={`/algo-updates/${p.slug}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary" aria-label="Open post"><ExternalLink className="h-4 w-4" /></a>
                  )}
                  <Button size="sm" variant="outline" onClick={() => togglePublish(p)}>
                    {p.is_published ? <><EyeOff className="mr-1 h-4 w-4" /> Unpublish</> : <><Eye className="mr-1 h-4 w-4" /> Publish</>}
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => edit(p)}><Pencil className="mr-1 h-4 w-4" /> Edit</Button>
                  <ConfirmDelete onConfirm={() => remove(p.id)} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      )}
      <Panel title="How posts go live">
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Write the post and switch on <b>Published</b>. It opens at growwww.in/algo-updates/&lt;slug&gt; straight away.</li>
          <li>The site rebuilds itself every night (or run "Build website" in GitHub Actions for sooner). That turns the post into a ready-made page for Google and adds it to the sitemap.</li>
          <li>Click <b>Deploy</b> in Serverbyt as usual.</li>
          <li>Ask Google to index the post in Search Console, or wait for it to read the sitemap.</li>
        </ol>
      </Panel>
    </div>
  );
}

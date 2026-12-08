// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Select, Avatar, Tabs, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Search, Check, X, Edit, AlertCircle } = Icons;

const COOK = { name: "Satya Ganaraju", email: "satya.ganaraju@quorq.ai" };

const RECIPES = [
  { id: "r-118", title: "Semolina focaccia, third attempt", category: "Breads", tags: ["slow rise", "vegetarian"], is_favourite: true, count: 6,
    ingredients: "Fine semolina, strong white flour, Sicilian olive oil, sea salt flakes, dried yeast", steps: "Autolyse 40 minutes. Three sets of folds. Overnight in the cold oven, dimple, bake 240C.", notes: "The twenty hour ferment is the whole trick. Tray of water on the bottom shelf.", updated: "4 Dec 2026" },
  { id: "r-117", title: "Cacio e pepe, the stubborn version", category: "Pasta", tags: ["20 minutes", "pantry"], is_favourite: true, count: 4,
    ingredients: "Tonnarelli, Pecorino Romano, Tellicherry peppercorns, pasta water", steps: "Toast the pepper dry. Build the cream off the heat. Beat it until it stops being grainy.", notes: "Fourth try was the first that did not split. Pan off the flame for a full minute.", updated: "2 Dec 2026" },
  { id: "r-116", title: "Harissa roast chicken and fennel", category: "Weeknight dinners", tags: ["one pan", "spicy"], is_favourite: true, count: 9,
    ingredients: "Chicken thighs, rose harissa, fennel bulbs, preserved lemon, new potatoes", steps: "Rub, rest an hour, roast 200C for 45 minutes, fennel in at the halfway mark.", notes: "Double the harissa for Priya. Potatoes under the thighs or they stay pale.", updated: "30 Nov 2026" },
  { id: "r-115", title: "Seville marmalade, batch three", category: "Preserves", tags: ["winter", "gift"], is_favourite: false, count: 5,
    ingredients: "Seville oranges, unwaxed lemon, preserving sugar, muslin bag of pips", steps: "Simmer two hours, shred peel, add sugar, hold a rolling boil to 104.5C.", notes: "Batch two set like concrete. Pull it off at 104.5, not 106.", updated: "28 Nov 2026" },
  { id: "r-114", title: "Nonna Lucia's ragu, six hours", category: "Pasta", tags: ["Sunday", "freezer"], is_favourite: false, count: 12,
    ingredients: "Beef shin, pancetta, soffritto, whole milk, Chianti, tinned San Marzano", steps: "Brown in batches. Milk first, wine second. Barely a bubble for six hours.", notes: "Freezes in four portions. Written down from her kitchen, November 2019.", updated: "24 Nov 2026" },
  { id: "r-113", title: "Lemon posset with thyme shortbread", category: "Desserts", tags: ["make ahead", "vegetarian"], is_favourite: false, count: 6,
    ingredients: "Double cream, caster sugar, Amalfi lemons, plain flour, butter, lemon thyme", steps: "Boil cream and sugar three minutes, off heat, juice in, strain, chill four hours.", notes: "Set in the small green glasses. Shortbread the morning of, not the day before.", updated: "21 Nov 2026" },
  { id: "r-112", title: "Black bean soup with burnt lime", category: "Soups", tags: ["batch cook", "vegan"], is_favourite: true, count: 10,
    ingredients: "Black turtle beans, cumin seed, chipotle, smoked paprika, limes, coriander stalks", steps: "Soak overnight. Char the limes cut side down. Blend half, leave the rest whole.", notes: "Thin it with the bean liquor, never water. Keeps five days.", updated: "17 Nov 2026" },
  { id: "r-111", title: "Buckwheat blini for New Year", category: "Small plates", tags: ["party", "make ahead"], is_favourite: false, count: 8,
    ingredients: "Buckwheat flour, plain flour, whole milk, yeast, eggs, soured cream, dill", steps: "Sponge two hours, fold in whipped whites, cook in a blini pan, hold warm in a cloth.", notes: "Makes about forty. Batter can rest in the fridge from the afternoon before.", updated: "12 Nov 2026" },
];

const CATEGORIES = ["Breads", "Desserts", "Pasta", "Preserves", "Small plates", "Soups", "Weeknight dinners"];

const FRAME = {
  border: "1px solid " + brand.accentColor,
  outline: "1px solid " + brand.primaryColor,
  outlineOffset: "4px",
  backgroundColor: "rgba(255,255,255,0.55)",
};

const Rule = ({ className = "" }) => (
  <div className={"flex items-center gap-3 " + className} aria-hidden="true">
    <span className="h-px flex-1" style={{ backgroundColor: brand.accentColor }} />
    <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: brand.primaryColor }} />
    <span className="h-px flex-1" style={{ backgroundColor: brand.accentColor }} />
  </div>
);

const HEADING = { fontFamily: brand.fontHeading, letterSpacing: "0.14em", textTransform: "uppercase", color: brand.primaryColor };

export default function Screen() {
  const navigate = useNavigate();
  const [recipes, setRecipes] = React.useState(RECIPES);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [tag, setTag] = React.useState("all");
  const [tab, setTab] = React.useState("all");
  const [loading, setLoading] = React.useState(true);
  const [sync, setSync] = React.useState("offline");
  const [notice, setNotice] = React.useState("");
  const [confirmOut, setConfirmOut] = React.useState(false);
  const signOutRef = React.useRef(null);
  const confirmRef = React.useRef(null);

  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  React.useEffect(() => {
    if (sync !== "syncing") return;
    const t = setTimeout(() => { setSync("synced"); setNotice("Your collection is up to date."); }, 900);
    return () => clearTimeout(t);
  }, [sync]);

  React.useEffect(() => {
    if (!confirmOut) return;
    if (confirmRef.current) confirmRef.current.focus();
    const onKey = (e) => { if (e.key === "Escape") { setConfirmOut(false); if (signOutRef.current) signOutRef.current.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmOut]);

  const allTags = Array.from(new Set(recipes.flatMap((r) => r.tags))).sort();
  const favourites = recipes.filter((r) => r.is_favourite).length;
  const q = query.trim().toLowerCase();

  const shown = recipes.filter((r) =>
    (tab === "all" || r.is_favourite) &&
    (category === "all" || r.category === category) &&
    (tag === "all" || r.tags.indexOf(tag) > -1) &&
    (!q || [r.title, r.ingredients, r.steps, r.notes, r.tags.join(" ")].join(" ").toLowerCase().includes(q))
  );

  const filtersOn = q !== "" || category !== "all" || tag !== "all" || tab !== "all";
  const clearAll = () => { setQuery(""); setCategory("all"); setTag("all"); setTab("all"); setNotice("Filters cleared. Showing every recipe."); };

  const toggleFavourite = (item) => {
    const r = recipes.find((x) => x.id === item.id);
    setRecipes(recipes.map((x) => (x.id === item.id ? { ...x, is_favourite: !x.is_favourite } : x)));
    setNotice(r.is_favourite ? "Removed " + r.title + " from favourites." : "Marked " + r.title + " as a favourite.");
  };

  const items = shown.map((r) => ({
    id: r.id,
    title: r.title,
    subtitle: r.category + " · " + r.tags.join(", ") + " · " + r.count + " ingredients",
    meta: "Updated " + r.updated,
    badge: r.is_favourite ? "Favourite" : null,
  }));

  const emptyBits = [];
  if (q) emptyBits.push('the word "' + query.trim() + '"');
  if (category !== "all") emptyBits.push("the " + category + " category");
  if (tag !== "all") emptyBits.push('the tag "' + tag + '"');
  if (tab === "favourites") emptyBits.push("your favourites");

  return (
    <div className="min-h-full px-4 py-8 sm:px-6" style={{ fontFamily: brand.fontBody, backgroundColor: brand.backgroundColor, color: brand.primaryColor }}>
      <style>{`@keyframes riseIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .deco-rise{animation:riseIn .28s ease-out both}
        @media (prefers-reduced-motion: reduce){.deco-rise{animation:none}}`}</style>

      <div className="mx-auto w-full max-w-4xl space-y-10">

        <div className="relative flex items-center justify-end gap-3">
          <Avatar name={COOK.name} />
          <span className="hidden text-sm sm:inline" style={{ color: brand.neutralColor }}>{COOK.email}</span>
          <Button ref={signOutRef} variant="secondary" size="sm" aria-haspopup="dialog" aria-expanded={confirmOut}
            onClick={() => setConfirmOut(!confirmOut)}
            className="uppercase tracking-widest" style={{ borderColor: brand.primaryColor, color: brand.primaryColor }}>
            Sign out
          </Button>
          {confirmOut ? (
            <div role="dialog" aria-modal="true" aria-labelledby="signout-title"
              className="deco-rise absolute right-0 top-12 z-10 w-72 p-5 shadow-lg" style={FRAME}>
              <h2 id="signout-title" className="text-sm" style={HEADING}>End this session</h2>
              <p className="mt-2 text-sm leading-6" style={{ color: brand.neutralColor }}>
                You will need your email and password to open your recipes again.
              </p>
              <div className="mt-4 flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => { setConfirmOut(false); if (signOutRef.current) signOutRef.current.focus(); }}>Stay signed in</Button>
                <Button ref={confirmRef} size="sm" onClick={() => navigate("login")}
                  className="uppercase tracking-widest" style={{ backgroundColor: brand.primaryColor, color: brand.accentColor }}>Sign out</Button>
              </div>
            </div>
          ) : null}
        </div>

        <header className="space-y-5 text-center">
          <div className="mx-auto inline-block px-8 py-5" style={FRAME}>
            <h1 className="text-3xl sm:text-4xl" style={HEADING}>My recipes</h1>
          </div>
          <Rule className="mx-auto max-w-sm" />
          <p className="text-sm leading-6" style={{ color: brand.neutralColor, fontVariantNumeric: "tabular-nums" }}>
            {recipes.length} recipes in your kitchen book, readable only by you.
          </p>
          <div>
            <Button onClick={() => navigate("recipe-editor")}
              className="px-8 py-3 text-sm uppercase tracking-[0.2em]"
              style={{ backgroundColor: brand.primaryColor, color: brand.accentColor, borderRadius: 0 }}>
              <Plus size={16} aria-hidden="true" className="mr-2 inline" />New recipe
            </Button>
          </div>
        </header>

        {sync !== "synced" ? (
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm" style={{ ...FRAME, backgroundColor: "rgba(255,255,255,0.35)" }}>
            <span className="flex items-center gap-2" style={{ color: brand.neutralColor }}>
              <AlertCircle size={16} aria-hidden="true" />
              {sync === "syncing" ? "Checking for changes saved on your phone." : "Saved on this device since 18:40. Changes from your phone may not be here yet."}
            </span>
            <Button variant="secondary" size="sm" disabled={sync === "syncing"} onClick={() => setSync("syncing")}
              className="uppercase tracking-widest" style={{ borderColor: brand.primaryColor }}>
              {sync === "syncing" ? "Checking" : "Check again"}
            </Button>
          </div>
        ) : null}

        <section aria-label="Collection totals" className="grid grid-cols-3 gap-px" style={{ backgroundColor: brand.accentColor }}>
          <Stat className="tabular-nums px-4 py-4" label="Recipes" value={recipes.length} />
          <Stat className="tabular-nums px-4 py-4" label="Favourites" value={favourites} />
          <Stat className="tabular-nums px-4 py-4" label="Tags" value={allTags.length} />
        </section>

        {recipes.length === 0 ? (
          <div className="px-6 py-10" style={FRAME}>
            <Empty
              title="Your kitchen book is blank"
              description="Start with the one you cook without thinking. Title, ingredients, steps, and whatever you tell yourself every time you make it."
              action={<Button onClick={() => navigate("recipe-editor")} style={{ backgroundColor: brand.primaryColor, color: brand.accentColor }}>Write your first recipe</Button>}
            />
          </div>
        ) : (
          <>
            <section className="space-y-6 p-6" style={FRAME} aria-labelledby="find-heading">
              <h2 id="find-heading" className="text-center text-base" style={HEADING}>Find a recipe</h2>
              <Rule className="mx-auto max-w-xs" />

              <Tabs
                tabs={[{ key: "all", label: "All recipes" }, { key: "favourites", label: "Favourites (" + favourites + ")" }]}
                active={tab}
                onChange={setTab}
              />

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="lg:col-span-1">
                  <Label htmlFor="recipe-search">Search your recipes</Label>
                  <Input id="recipe-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder="pepper, ragu, marmalade" style={{ borderRadius: 0 }} />
                  <p className="mt-1 text-xs" style={{ color: brand.neutralColor }}>Looks in titles, ingredients, steps, notes and tags.</p>
                </div>
                <div>
                  <Label htmlFor="recipe-category">Category</Label>
                  <Select id="recipe-category" value={category} onChange={(e) => setCategory(e.target.value)} style={{ borderRadius: 0 }}
                    options={[{ value: "all", label: "All categories" }].concat(CATEGORIES.map((c) => ({ value: c, label: c })))} />
                </div>
                <div>
                  <Label htmlFor="recipe-tag">Tag</Label>
                  <Select id="recipe-tag" value={tag} onChange={(e) => setTag(e.target.value)} style={{ borderRadius: 0 }}
                    options={[{ value: "all", label: "All tags" }].concat(allTags.map((t) => ({ value: t, label: t })))} />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: brand.accentColor }}>
                <p className="text-sm" style={{ color: brand.neutralColor, fontVariantNumeric: "tabular-nums" }}>
                  {loading ? "Opening your collection" : "Showing " + shown.length + " of " + recipes.length + " recipes"}
                </p>
                <Button variant="ghost" size="sm" disabled={!filtersOn} onClick={clearAll} className="uppercase tracking-widest">
                  <X size={14} aria-hidden="true" className="mr-1 inline" />Clear filters
                </Button>
              </div>
            </section>

            <p role="status" aria-live="polite" className="min-h-[1.25rem] text-center text-sm" style={{ color: brand.primaryColor }}>{notice}</p>

            <section aria-labelledby="collection-heading" className="space-y-5">
              <h2 id="collection-heading" className="text-center text-base" style={HEADING}>
                {tab === "favourites" ? "Favourites" : "The collection"}
              </h2>
              <Rule className="mx-auto max-w-xs" />
              <div className="p-4 sm:p-6" style={FRAME}>
                <DataList
                  items={items}
                  layout="rows"
                  state={loading ? "loading" : items.length ? "ready" : "empty"}
                  emptyText={"Nothing here matches " + (emptyBits.length ? emptyBits.join(" and ") : "that") + ". Try a different word, or clear the filters to see all " + recipes.length + " recipes."}
                  actions={[{ key: "favourite", label: "Favourite" }, { key: "edit", label: "Edit" }]}
                  onAction={(key, item) => (key === "favourite" ? toggleFavourite(item) : navigate("recipe-editor"))}
                  onItemClick={() => navigate("recipe-detail")}
                />
              </div>
            </section>
          </>
        )}

        <footer className="pb-4 text-center">
          <Rule className="mx-auto max-w-xs" />
          <p className="mt-4 text-xs leading-5" style={{ color: brand.neutralColor }}>
            Every recipe here belongs to your account alone. Nothing is shared and nothing is published.
          </p>
        </footer>
      </div>
    </div>
  );
}

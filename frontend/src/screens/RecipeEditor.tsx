// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Separator, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Check, X, ChevronRight, Clock, Trash, Edit, ArrowLeft, AlertCircle } = Icons;

const CATEGORIES = ["Breakfast", "Starters", "Mains", "Sides", "Baking", "Desserts", "Preserves", "Drinks"];

const TAG_LIBRARY = ["weeknight", "one pot", "make ahead", "batch cook", "freezer", "vegetarian", "Sunday lunch", "nan's recipes"];

const RECIPE = {
  id: "rcp_2291",
  title: "Saffron fennel fish stew",
  category: "Mains",
  ingredients:
    "2 tbsp olive oil\n1 fennel bulb, sliced thin\n3 garlic cloves, sliced\n1 tin (400 g) chopped tomatoes\n250 ml dry white wine\n600 ml fish stock\nGood pinch of saffron, about 20 threads\n600 g firm white fish, cut in chunks\n200 g mussels, scrubbed\nZest of 1 orange\nSea salt and black pepper",
  steps:
    "1. Warm the oil in a wide pan. Cook the fennel over a low heat for 10 minutes until soft, not coloured.\n2. Add the garlic for a minute, then the tomatoes and wine. Simmer 8 minutes.\n3. Soak the saffron in 2 tbsp of warm stock, then add it with the rest of the stock. Season.\n4. Slide in the fish, cover, cook 4 minutes. Add the mussels and cook 3 minutes more, until they open.\n5. Off the heat, stir through the orange zest. Rest 2 minutes before serving.",
  notes:
    "Cooked for Priya and Tom on 29 November. The orange zest at the end is the whole trick. Halve the saffron next time, it ran a little medicinal. Needs bread and nothing else.",
  tags: ["weeknight", "one pot"],
  is_favourite: true,
  photo_name: "stew-29-nov.jpg",
  photo_size: "1.8 MB",
  updated_at: "4 December 2026, 18:42",
};

const FIELDS = [
  { key: "title", label: "Title", required: true, placeholder: "What do you call this one?" },
  { key: "ingredients", label: "Ingredients", type: "textarea", placeholder: "One ingredient per line" },
  { key: "steps", label: "Steps", type: "textarea", placeholder: "Number them however you cook" },
  { key: "notes", label: "Notes to myself", type: "textarea", placeholder: "Who you cooked it for, what to change" },
  { key: "category", label: "Category", type: "select", options: CATEGORIES },
];

const MAX_MB = 8;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const SURFACE = "rgba(255,255,255,0.62)";
const MUTED = "rgba(18,32,28,0.72)";

const frame = () => ({
  backgroundColor: SURFACE,
  border: "1px solid " + brand.accentColor,
  outline: "1px solid " + brand.primaryColor,
  outlineOffset: "4px",
  borderRadius: brand.radius,
});

const DiamondRule = () => (
  <div className="mx-auto mt-4 flex max-w-xs items-center gap-2" aria-hidden="true">
    <span className="h-px flex-1" style={{ backgroundColor: brand.accentColor }} />
    <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: brand.primaryColor }} />
    <span className="h-px flex-1" style={{ backgroundColor: brand.accentColor }} />
  </div>
);

const BlockTitle = ({ children }) => (
  <h2
    className="text-xs uppercase tracking-[0.28em]"
    style={{ fontFamily: brand.fontHeading, color: brand.primaryColor }}
  >
    {children}
  </h2>
);

export default function Screen() {
  const navigate = useNavigate();
  const [title, setTitle] = React.useState(RECIPE.title);
  const [category, setCategory] = React.useState(RECIPE.category);
  const [tags, setTags] = React.useState(RECIPE.tags);
  const [tagDraft, setTagDraft] = React.useState("");
  const [tagError, setTagError] = React.useState("");
  const [fav, setFav] = React.useState(RECIPE.is_favourite);
  const [photo, setPhoto] = React.useState({ name: RECIPE.photo_name, size: RECIPE.photo_size, url: null });
  const [photoError, setPhotoError] = React.useState("");
  const [confirmRemove, setConfirmRemove] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);
  const [savedAt, setSavedAt] = React.useState(null);

  const handleSave = (values) => {
    const next = (values.title || "").trim();
    if (next) setTitle(next);
    if (values.category) setCategory(values.category);
    const now = new Date();
    setSavedAt(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    setDirty(false);
  };

  const addTag = (raw) => {
    const name = raw.trim();
    if (!name) {
      setTagError("Type a word before you add it.");
      return;
    }
    if (name.length > 24) {
      setTagError("Keep a tag under 24 characters so it fits the list.");
      return;
    }
    if (tags.some((t) => t.toLowerCase() === name.toLowerCase())) {
      setTagError("This recipe already carries that tag.");
      return;
    }
    setTags(tags.concat(name));
    setTagDraft("");
    setTagError("");
    setDirty(true);
  };

  const removeTag = (name) => {
    setTags(tags.filter((t) => t !== name));
    setTagError("");
    setDirty(true);
  };

  const onFile = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (ACCEPTED.indexOf(file.type) === -1) {
      setPhotoError("That file is not a photo this app can read. Use JPEG, PNG or WebP. Your current photo is untouched.");
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setPhotoError("That photo is " + (file.size / 1048576).toFixed(1) + " MB. The limit is " + MAX_MB + " MB, so try a smaller copy.");
      return;
    }
    setPhoto({ name: file.name, size: (file.size / 1048576).toFixed(1) + " MB", url: URL.createObjectURL(file) });
    setPhotoError("");
    setConfirmRemove(false);
    setDirty(true);
  };

  const status = dirty
    ? { icon: <Clock size={13} aria-hidden="true" />, text: "Not saved yet" }
    : savedAt
    ? { icon: <Check size={13} aria-hidden="true" />, text: "Saved at " + savedAt }
    : { icon: <Clock size={13} aria-hidden="true" />, text: "Last saved " + RECIPE.updated_at };

  const suggestions = TAG_LIBRARY.filter((t) => tags.indexOf(t) === -1).slice(0, 4);

  return (
    <div
      className="min-h-full px-4 py-8 sm:px-8"
      style={{ fontFamily: brand.fontBody, backgroundColor: brand.backgroundColor, color: brand.primaryColor }}
    >
      <style>{`@keyframes rn-rise{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}.rn-rise{animation:rn-rise .18s ease-out}@media (prefers-reduced-motion:reduce){.rn-rise{animation:none}}`}</style>

      <div className="mx-auto max-w-5xl space-y-8">
        <header className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="secondary" onClick={() => navigate("recipes")}>
              <ArrowLeft size={14} aria-hidden="true" /> My recipes
            </Button>
            <p
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs"
              style={{
                fontVariantNumeric: "tabular-nums",
                border: "1px solid " + brand.accentColor,
                color: MUTED,
                borderRadius: brand.radius,
              }}
            >
              {status.icon}
              {status.text}
            </p>
          </div>

          <div className="text-center">
            <h1
              className="text-2xl uppercase leading-tight tracking-[0.3em] sm:text-3xl"
              style={{ fontFamily: brand.fontHeading }}
            >
              Edit recipe
            </h1>
            <p className="mt-3 text-sm" style={{ color: MUTED }}>
              {title}, filed under {category}
            </p>
            <DiamondRule />
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-3">
          <section className="p-6 sm:p-8 lg:col-span-2" style={frame()}>
            <div className="mb-6 space-y-2">
              <BlockTitle>The recipe</BlockTitle>
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                Ingredients read best one per line. Everything here is yours alone and saves together when you press Save
                recipe.
              </p>
            </div>
            <DataForm
              fields={FIELDS}
              defaultValues={{
                title: RECIPE.title,
                ingredients: RECIPE.ingredients,
                steps: RECIPE.steps,
                notes: RECIPE.notes,
                category: RECIPE.category,
              }}
              submitLabel="Save recipe"
              successMessage="Saved. Your changes are in your collection."
              onSubmit={handleSave}
            />
          </section>

          <aside className="space-y-8">
            <section className="p-5" style={frame()}>
              <BlockTitle>Photo</BlockTitle>
              <div className="mt-4 space-y-4">
                {photo ? (
                  <div className="rn-rise">
                    {photo.url ? (
                      <img
                        src={photo.url}
                        alt={"Photo attached to " + title}
                        className="h-40 w-full object-cover"
                        style={{ border: "1px solid " + brand.accentColor }}
                      />
                    ) : (
                      <div
                        className="flex h-40 w-full flex-col items-center justify-center gap-2 text-center"
                        style={{ border: "1px solid " + brand.accentColor, backgroundColor: "rgba(159,181,127,0.22)" }}
                      >
                        <span className="h-2 w-2 rotate-45" style={{ backgroundColor: brand.primaryColor }} aria-hidden="true" />
                        <span className="text-xs tracking-wide" style={{ color: brand.primaryColor }}>
                          {photo.name}
                        </span>
                      </div>
                    )}
                    <p className="mt-2 text-xs" style={{ color: MUTED, fontVariantNumeric: "tabular-nums" }}>
                      {photo.size} attached to this recipe
                    </p>
                  </div>
                ) : (
                  <Empty
                    title="No photo on this recipe"
                    description="Add one and the dish shows on its card in My recipes. A recipe is perfectly valid without one."
                  />
                )}

                {confirmRemove ? (
                  <div
                    className="rn-rise space-y-3 p-3"
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setConfirmRemove(false);
                    }}
                    style={{ border: "1px solid " + brand.primaryColor }}
                  >
                    <p className="text-sm" style={{ color: brand.primaryColor }}>
                      Remove {photo ? photo.name : "this photo"} from the recipe?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        autoFocus
                        onClick={() => {
                          setPhoto(null);
                          setConfirmRemove(false);
                          setPhotoError("");
                          setDirty(true);
                        }}
                      >
                        Remove photo
                      </Button>
                      <Button variant="secondary" onClick={() => setConfirmRemove(false)}>
                        Keep it
                      </Button>
                    </div>
                  </div>
                ) : null}

                <div className="space-y-2">
                  <Label htmlFor="recipe-photo">{photo ? "Replace the photo" : "Choose a photo"}</Label>
                  <p className="text-xs" style={{ color: MUTED }}>
                    JPEG, PNG or WebP, up to {MAX_MB} MB.
                  </p>
                  <Input id="recipe-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={onFile} className="text-sm" />
                </div>

                {photoError ? (
                  <p
                    className="rn-rise flex gap-2 p-3 text-xs leading-relaxed"
                    role="alert"
                    style={{ border: "1px solid " + brand.primaryColor, color: brand.primaryColor }}
                  >
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{photoError}</span>
                  </p>
                ) : null}

                {photo && !confirmRemove ? (
                  <Button variant="secondary" onClick={() => setConfirmRemove(true)}>
                    <Trash size={14} aria-hidden="true" /> Remove photo
                  </Button>
                ) : null}
              </div>
            </section>

            <section className="p-5" style={frame()}>
              <BlockTitle>Tags</BlockTitle>
              <div className="mt-4 space-y-4">
                {tags.length === 0 ? (
                  <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                    No tags yet. A tag or two is what groups this recipe with the others like it in your list.
                  </p>
                ) : (
                  <ul className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <li key={t} className="rn-rise">
                        <span
                          className="inline-flex h-11 items-center gap-1 pl-3 text-sm"
                          style={{ border: "1px solid " + brand.accentColor, color: brand.primaryColor }}
                        >
                          {t}
                          <button
                            type="button"
                            aria-label={"Remove tag " + t}
                            onClick={() => removeTag(t)}
                            className="flex h-11 w-9 items-center justify-center focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                            style={{ outlineColor: brand.primaryColor, color: MUTED }}
                          >
                            <X size={14} aria-hidden="true" />
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <form
                  className="space-y-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    addTag(tagDraft);
                  }}
                >
                  <Label htmlFor="tag-draft">Add a tag</Label>
                  <div className="flex gap-2">
                    <Input
                      id="tag-draft"
                      value={tagDraft}
                      onChange={(e) => {
                        setTagDraft(e.target.value);
                        setTagError("");
                      }}
                      placeholder="freezer"
                      aria-describedby={tagError ? "tag-error" : undefined}
                    />
                    <Button type="submit" variant="secondary">
                      <Plus size={14} aria-hidden="true" /> Add
                    </Button>
                  </div>
                  {tagError ? (
                    <p id="tag-error" role="alert" className="flex items-center gap-2 text-xs" style={{ color: brand.primaryColor }}>
                      <AlertCircle size={13} aria-hidden="true" /> {tagError}
                    </p>
                  ) : null}
                </form>

                {suggestions.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-xs" style={{ color: MUTED }}>
                      Tags you already use
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((s) => (
                        <Button key={s} variant="secondary" onClick={() => addTag(s)} aria-label={"Add the tag " + s}>
                          {s}
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </section>

            <section className="p-5" style={frame()}>
              <BlockTitle>Favourite</BlockTitle>
              <div className="mt-4 space-y-3">
                <Button
                  variant={fav ? undefined : "secondary"}
                  aria-pressed={fav}
                  onClick={() => {
                    setFav(!fav);
                    setDirty(true);
                  }}
                  className="w-full justify-center"
                >
                  {fav ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                  {fav ? "In favourites" : "Add to favourites"}
                </Button>
                <p className="text-xs leading-relaxed" style={{ color: MUTED }}>
                  {fav
                    ? "Flagged in your list, and it turns up under the favourites filter."
                    : "Favourites stay one tap away when you only want the recipes you cook most."}
                </p>
                <Separator />
                <Button variant="secondary" onClick={() => navigate("recipe-detail")} className="w-full justify-center">
                  Read the recipe <ChevronRight size={14} aria-hidden="true" />
                </Button>
              </div>
            </section>
          </aside>
        </div>

        <footer className="pt-2 text-center">
          <DiamondRule />
          <p className="mt-4 text-xs" style={{ color: MUTED, fontVariantNumeric: "tabular-nums" }}>
            Recipe {RECIPE.id}, kept in your collection alone. Nobody else can open it.
          </p>
        </footer>
      </div>
    </div>
  );
}

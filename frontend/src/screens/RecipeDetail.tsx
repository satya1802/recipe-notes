// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Label, Checkbox, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Check, User, Clock, Trash, Edit, ArrowLeft, CheckCircle } = Icons;

const RECIPE = {
  id: "rc-2048",
  title: "Lamb and apricot tagine",
  category: "Sunday mains",
  tags: ["slow cook", "moroccan", "freezes well"],
  serves: 6,
  time: "3 h 20 min",
  oven: "160°C fan",
  created: "9 April 2024",
  updated: "2 December 2026",
  photo:
    "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=70",
  ingredients: [
    { qty: "1.2 kg", item: "lamb shoulder, cut into large dice" },
    { qty: "2 tbsp", item: "ras el hanout" },
    { qty: "200 g", item: "dried apricots, soaked" },
    { qty: "400 g", item: "tin of chickpeas, drained" },
    { qty: "2", item: "red onions, sliced thin" },
    { qty: "4", item: "garlic cloves, crushed" },
    { qty: "1 tbsp", item: "honey" },
    { qty: "700 ml", item: "lamb stock, hot" },
    { qty: "1", item: "cinnamon stick" },
    { qty: "30 g", item: "flaked almonds, toasted" },
    { qty: "1 bunch", item: "coriander, leaves only" },
  ],
  steps: [
    "Soak the apricots in warm water for 30 minutes while you prepare everything else. Keep the soaking water.",
    "Toss the lamb with the ras el hanout and a good pinch of salt. Brown it in the casserole in three batches so it colours instead of steaming.",
    "Soften the onions in the same pot for 10 minutes, then add the garlic and the cinnamon stick for one more minute.",
    "Return the lamb, pour in the stock and the apricot soaking water, bring to a bare simmer and cover.",
    "Move to the oven at 160°C fan for 2 hours 30 minutes. Stir in the apricots, chickpeas and honey for the last 40 minutes.",
    "Rest the pot off the heat for 15 minutes. Scatter the almonds and coriander just before it goes to the table.",
  ],
  notes:
    "Mum uses prunes instead of apricots and skips the honey entirely. The apricots need the full soak or they stay chewy in the middle. I doubled this for Ravi's birthday in October and the 28 cm casserole only just held it. Serve with the coarse barley couscous, never the fine one.",
};

const OWNER_EMAIL = "satya.ganaraju@quorq.ai";

const Frame = ({ children, className = "" }) => (
  <div
    className={className}
    style={{ padding: "3px", border: "1px solid " + brand.primaryColor }}
  >
    <div
      className="h-full"
      style={{ border: "1px solid " + brand.accentColor }}
    >
      {children}
    </div>
  </div>
);

const Diamond = ({ size = 6 }) => (
  <span
    aria-hidden="true"
    className="inline-block rotate-45"
    style={{
      width: size,
      height: size,
      backgroundColor: brand.primaryColor,
      flex: "none",
    }}
  />
);

const Rule = () => (
  <div aria-hidden="true" className="flex items-center gap-3 py-1">
    <span className="h-px flex-1" style={{ backgroundColor: brand.accentColor }} />
    <Diamond size={7} />
    <span className="h-px flex-1" style={{ backgroundColor: brand.accentColor }} />
  </div>
);

const SectionHead = ({ children, aside }) => (
  <div
    className="mb-5 flex items-baseline justify-between gap-4 pb-2"
    style={{ borderBottom: "1px solid " + brand.accentColor }}
  >
    <h2
      className="text-[13px] uppercase"
      style={{ fontFamily: brand.fontHeading, letterSpacing: "0.26em" }}
    >
      {children}
    </h2>
    {aside ? (
      <span
        className="text-xs tabular-nums"
        style={{ color: brand.neutralColor }}
      >
        {aside}
      </span>
    ) : null}
  </div>
);

export default function Screen() {
  const navigate = useNavigate();
  const [favourite, setFavourite] = React.useState(true);
  const [confirming, setConfirming] = React.useState(false);
  const [deleted, setDeleted] = React.useState(false);
  const [gathered, setGathered] = React.useState([1, 4]);
  const [bigText, setBigText] = React.useState(false);
  const [photoFailed, setPhotoFailed] = React.useState(false);
  const cancelRef = React.useRef(null);
  const deleteRef = React.useRef(null);

  React.useEffect(() => {
    if (confirming && cancelRef.current) cancelRef.current.focus();
  }, [confirming]);

  const closeConfirm = () => {
    setConfirming(false);
    if (deleteRef.current) deleteRef.current.focus();
  };

  const toggleGathered = (i) =>
    setGathered((g) => (g.includes(i) ? g.filter((x) => x !== i) : g.concat(i)));

  const css = `
    @keyframes decoIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .deco-in { animation: decoIn 240ms ease-out both; }
    .deco-focus:focus-visible { outline: 2px solid ${brand.primaryColor}; outline-offset: 3px; }
    .deco-ing { transition: opacity 150ms ease, color 150ms ease; }
    @media (prefers-reduced-motion: reduce) { .deco-in { animation: none; } }
  `;

  const page = {
    backgroundColor: brand.backgroundColor,
    color: brand.primaryColor,
    fontFamily: brand.fontBody,
    minHeight: "100%",
  };

  if (deleted) {
    return (
      <div style={page}>
        <style>{css}</style>
        <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
          <Frame className="deco-in">
            <div className="space-y-5 px-6 py-10 text-center sm:px-10">
              <CheckCircle size={28} aria-hidden="true" className="mx-auto" />
              <h1
                className="text-2xl uppercase"
                style={{ fontFamily: brand.fontHeading, letterSpacing: "0.16em" }}
              >
                Recipe deleted
              </h1>
              <Rule />
              <p className="text-base leading-relaxed">
                {RECIPE.title} has left your collection, along with its notes and
                photo. Put it back now if that was a slip.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
                <Button
                  className="deco-focus h-11 w-full px-6 uppercase sm:w-auto"
                  style={{
                    backgroundColor: brand.primaryColor,
                    color: brand.accentColor,
                    borderRadius: 0,
                    letterSpacing: "0.18em",
                    fontSize: 13,
                  }}
                  onClick={() => navigate("recipes")}
                >
                  Back to my recipes
                </Button>
                <Button
                  variant="secondary"
                  className="deco-focus h-11 w-full px-6 uppercase sm:w-auto"
                  style={{
                    backgroundColor: "transparent",
                    color: brand.primaryColor,
                    border: "1px solid " + brand.primaryColor,
                    borderRadius: 0,
                    letterSpacing: "0.18em",
                    fontSize: 13,
                  }}
                  onClick={() => setDeleted(false)}
                >
                  Undo delete
                </Button>
              </div>
            </div>
          </Frame>
        </div>
      </div>
    );
  }

  const bodySize = bigText ? "text-lg leading-8" : "text-base leading-7";

  return (
    <div style={page}>
      <style>{css}</style>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="ghost"
            className="deco-focus h-11 px-2 text-[13px] uppercase"
            style={{
              color: brand.primaryColor,
              backgroundColor: "transparent",
              borderRadius: 0,
              letterSpacing: "0.16em",
            }}
            onClick={() => navigate("recipes")}
          >
            <ArrowLeft size={14} aria-hidden="true" className="mr-2" />
            All recipes
          </Button>
          <p
            className="flex items-center gap-2 text-xs"
            style={{ color: brand.neutralColor }}
          >
            <User size={13} aria-hidden="true" />
            Private to {OWNER_EMAIL}
          </p>
        </div>

        <header className="mt-6 text-center">
          <p
            className="text-[11px] uppercase"
            style={{ color: brand.neutralColor, letterSpacing: "0.34em" }}
          >
            {RECIPE.category}
          </p>
          <h1
            className="mx-auto mt-3 max-w-2xl text-3xl uppercase sm:text-4xl"
            style={{
              fontFamily: brand.fontHeading,
              letterSpacing: "0.14em",
              lineHeight: 1.25,
            }}
          >
            {RECIPE.title}
          </h1>
          <div className="mx-auto mt-5 max-w-md">
            <Rule />
          </div>
          <dl className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm tabular-nums">
            <div className="flex items-center gap-2">
              <dt style={{ color: brand.neutralColor }}>Serves</dt>
              <dd>{RECIPE.serves}</dd>
            </div>
            <Diamond size={5} />
            <div className="flex items-center gap-2">
              <dt style={{ color: brand.neutralColor }}>Total</dt>
              <dd>{RECIPE.time}</dd>
            </div>
            <Diamond size={5} />
            <div className="flex items-center gap-2">
              <dt style={{ color: brand.neutralColor }}>Oven</dt>
              <dd>{RECIPE.oven}</dd>
            </div>
            <Diamond size={5} />
            <div className="flex items-center gap-2">
              <dt style={{ color: brand.neutralColor }}>Updated</dt>
              <dd>{RECIPE.updated}</dd>
            </div>
          </dl>

          <ul className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {RECIPE.tags.map((tag) => (
              <li key={tag}>
                <button
                  type="button"
                  onClick={() => navigate("recipes")}
                  className="deco-focus h-9 px-3 text-xs uppercase"
                  style={{
                    border: "1px solid " + brand.accentColor,
                    letterSpacing: "0.18em",
                    color: brand.primaryColor,
                  }}
                  aria-label={"See all recipes tagged " + tag}
                >
                  {tag}
                </button>
              </li>
            ))}
          </ul>
        </header>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button
            className="deco-focus h-12 px-8 uppercase"
            style={{
              backgroundColor: brand.primaryColor,
              color: brand.accentColor,
              borderRadius: 0,
              letterSpacing: "0.2em",
              fontSize: 13,
            }}
            onClick={() => navigate("recipe-editor")}
          >
            <Edit size={15} aria-hidden="true" className="mr-2" />
            Edit recipe
          </Button>
          <Button
            variant="secondary"
            aria-pressed={favourite}
            onClick={() => setFavourite((f) => !f)}
            className="deco-focus h-12 px-6 uppercase"
            style={{
              backgroundColor: favourite ? brand.accentColor : "transparent",
              color: brand.primaryColor,
              border: "1px solid " + brand.primaryColor,
              borderRadius: 0,
              letterSpacing: "0.16em",
              fontSize: 13,
            }}
          >
            {favourite ? (
              <Check size={15} aria-hidden="true" className="mr-2" />
            ) : (
              <Plus size={15} aria-hidden="true" className="mr-2" />
            )}
            {favourite ? "In favourites" : "Add to favourites"}
          </Button>
          <Button
            ref={deleteRef}
            variant="ghost"
            onClick={() => setConfirming(true)}
            className="deco-focus h-12 px-5 uppercase"
            style={{
              backgroundColor: "transparent",
              color: brand.neutralColor,
              borderRadius: 0,
              letterSpacing: "0.16em",
              fontSize: 13,
            }}
          >
            <Trash size={15} aria-hidden="true" className="mr-2" />
            Delete
          </Button>
        </div>

        {confirming ? (
          <div
            role="alertdialog"
            aria-labelledby="delete-heading"
            aria-describedby="delete-copy"
            onKeyDown={(e) => {
              if (e.key === "Escape") closeConfirm();
            }}
            className="deco-in mx-auto mt-6 max-w-xl"
          >
            <Frame>
              <div
                className="px-6 py-6 text-center"
                style={{ backgroundColor: brand.backgroundColor }}
              >
                <h2
                  id="delete-heading"
                  className="text-base uppercase"
                  style={{
                    fontFamily: brand.fontHeading,
                    letterSpacing: "0.18em",
                  }}
                >
                  Delete {RECIPE.title}?
                </h2>
                <p id="delete-copy" className="mt-3 text-sm leading-6">
                  The ingredients, method, notes and photo go with it. You can undo
                  it straight after, not later.
                </p>
                <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button
                    ref={cancelRef}
                    variant="secondary"
                    onClick={closeConfirm}
                    className="deco-focus h-11 px-6 uppercase"
                    style={{
                      backgroundColor: "transparent",
                      color: brand.primaryColor,
                      border: "1px solid " + brand.primaryColor,
                      borderRadius: 0,
                      letterSpacing: "0.16em",
                      fontSize: 13,
                    }}
                  >
                    Keep recipe
                  </Button>
                  <Button
                    onClick={() => {
                      setConfirming(false);
                      setDeleted(true);
                    }}
                    className="deco-focus h-11 px-6 uppercase"
                    style={{
                      backgroundColor: brand.primaryColor,
                      color: brand.accentColor,
                      borderRadius: 0,
                      letterSpacing: "0.16em",
                      fontSize: 13,
                    }}
                  >
                    <Trash size={15} aria-hidden="true" className="mr-2" />
                    Delete recipe
                  </Button>
                </div>
              </div>
            </Frame>
          </div>
        ) : null}

        <div className="mt-10 grid gap-10 lg:grid-cols-[330px_1fr]">
          <div className="space-y-8">
            <Frame>
              {photoFailed ? (
                <div className="px-4 py-8">
                  <Empty
                    title="No photo on this recipe"
                    description="Add one the next time you edit it, so you can see what the tagine should look like when it comes out."
                    action={
                      <Button
                        className="deco-focus h-11 px-5 uppercase"
                        style={{
                          backgroundColor: brand.primaryColor,
                          color: brand.accentColor,
                          borderRadius: 0,
                          letterSpacing: "0.16em",
                          fontSize: 13,
                        }}
                        onClick={() => navigate("recipe-editor")}
                      >
                        Add a photo
                      </Button>
                    }
                  />
                </div>
              ) : (
                <img
                  src={RECIPE.photo}
                  alt="The finished tagine in a wide casserole, scattered with almonds and coriander"
                  className="block h-64 w-full object-cover lg:h-72"
                  onError={() => setPhotoFailed(true)}
                />
              )}
            </Frame>

            <section aria-labelledby="ingredients-heading">
              <div className="sr-only" id="ingredients-heading">
                Ingredients
              </div>
              <SectionHead
                aside={gathered.length + " of " + RECIPE.ingredients.length + " gathered"}
              >
                Ingredients
              </SectionHead>
              <ul className="space-y-1">
                {RECIPE.ingredients.map((ing, i) => {
                  const done = gathered.includes(i);
                  return (
                    <li
                      key={ing.item}
                      className="deco-ing flex items-start gap-3 py-2"
                      style={{ opacity: done ? 0.5 : 1 }}
                    >
                      <Checkbox
                        id={"ing-" + i}
                        checked={done}
                        onChange={() => toggleGathered(i)}
                        className="deco-focus mt-1"
                      />
                      <Label
                        htmlFor={"ing-" + i}
                        className={
                          (bigText ? "text-base" : "text-sm") +
                          " flex-1 cursor-pointer leading-6"
                        }
                        style={{ textDecoration: done ? "line-through" : "none" }}
                      >
                        <span className="tabular-nums" style={{ fontWeight: 600 }}>
                          {ing.qty}
                        </span>{" "}
                        {ing.item}
                      </Label>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>

          <div className="space-y-10">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs" style={{ color: brand.neutralColor }}>
                Reading on a phone at the hob? Make the method bigger.
              </p>
              <Button
                variant="secondary"
                aria-pressed={bigText}
                onClick={() => setBigText((b) => !b)}
                className="deco-focus h-10 shrink-0 px-4 text-[11px] uppercase"
                style={{
                  backgroundColor: bigText ? brand.accentColor : "transparent",
                  color: brand.primaryColor,
                  border: "1px solid " + brand.accentColor,
                  borderRadius: 0,
                  letterSpacing: "0.16em",
                }}
              >
                Kitchen text: {bigText ? "large" : "standard"}
              </Button>
            </div>

            <section>
              <SectionHead aside={RECIPE.steps.length + " steps"}>Method</SectionHead>
              <ol className="space-y-6">
                {RECIPE.steps.map((step, i) => (
                  <li key={i} className="flex gap-5">
                    <span
                      aria-hidden="true"
                      className="shrink-0 tabular-nums"
                      style={{
                        fontFamily: brand.fontHeading,
                        fontSize: 22,
                        lineHeight: "28px",
                        color: brand.accentColor,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className={bodySize + " max-w-[68ch]"}>{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <SectionHead>Notes to self</SectionHead>
              <Frame>
                <p
                  className={(bigText ? "text-lg leading-8" : "text-base leading-7") + " px-5 py-5 max-w-[68ch]"}
                >
                  {RECIPE.notes}
                </p>
              </Frame>
            </section>
          </div>
        </div>

        <footer className="mt-14">
          <Rule />
          <div className="mt-4 flex flex-col items-center gap-2 text-center text-xs tabular-nums sm:flex-row sm:justify-between">
            <p style={{ color: brand.neutralColor }}>
              Added {RECIPE.created}. Last edited {RECIPE.updated}.
            </p>
            <p
              className="flex items-center gap-2"
              style={{ color: brand.neutralColor }}
            >
              <Clock size={13} aria-hidden="true" />
              Kept on this device for the kitchen. Last synced today, 11:42.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

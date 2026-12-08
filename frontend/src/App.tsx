import { NavLink, Navigate, Outlet, Route, Routes } from "react-router-dom";

import SignUp from "@/screens/SignUp";
import Login from "@/screens/Login";
import Recipes from "@/screens/Recipes";
import RecipeDetail from "@/screens/RecipeDetail";
import RecipeEditor from "@/screens/RecipeEditor";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "block rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
  ].join(" ");

// The screens behind sign-in render inside the side menu. Login and the other
// screens shown before sign-in render on their own, with no menu around them.
function Shell() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-56 shrink-0 border-r p-4"
        style={{
          backgroundColor: "var(--brand-surface)",
          borderColor: "var(--brand-border)",
        }}
      >
        <p
          className="mb-4 px-3 text-sm font-semibold"
          style={{ fontFamily: "var(--brand-font-heading)" }}
        >
          {"Recipe notes"}
        </p>
        <nav className="flex flex-col gap-1">
          <NavLink to="/recipes" className={navLinkClass}>
            {"My recipes"}
          </NavLink>
          <NavLink to="/recipe-detail" className={navLinkClass}>
            {"Recipe"}
          </NavLink>
          <NavLink to="/recipe-editor" className={navLinkClass}>
            {"Edit recipe"}
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Shell />}>
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipe-detail" element={<RecipeDetail />} />
        <Route path="/recipe-editor" element={<RecipeEditor />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

"use client";

import { ReactNode, useState } from "react";

type AdminTab = "collections" | "subcategories" | "products";

type AdminDashboardShellProps = {
  collectionsContent: ReactNode;
  subcategoriesContent: ReactNode;
  productsContent: ReactNode;
};

const tabs: { id: AdminTab; label: string }[] = [
  // { id: "collections", label: "Collections" },
  // { id: "subcategories", label: "Subcategories" },
  { id: "products", label: "Products" },
];

export default function AdminDashboardShell({
  collectionsContent,
  subcategoriesContent,
  productsContent,
}: AdminDashboardShellProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("products");

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 lg:flex-row">
      <aside className="rounded-xl border border-zinc-200 bg-white p-4 lg:sticky lg:top-6 lg:h-fit lg:w-64">
        <p className="px-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">Admin</p>
        <nav className="mt-3 space-y-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`block w-full rounded-md px-3 py-2 text-left text-sm transition ${
                  isActive ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
        <form action="/admin/logout" method="post" className="mt-4 border-t border-zinc-200 pt-3">
          <button type="submit" className="w-full rounded-md px-3 py-2 text-left text-sm text-zinc-600 hover:bg-zinc-100">
            Logout
          </button>
        </form>
      </aside>

      <section className="flex-1">
        <div className="space-y-6">
          {activeTab === "collections" ? collectionsContent : null}
          {activeTab === "subcategories" ? subcategoriesContent : null}
          {activeTab === "products" ? productsContent : null}
        </div>
      </section>
    </div>
  );
}

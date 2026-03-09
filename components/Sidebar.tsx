"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

type CategoryChild = { id: string; name: string; slug?: string; children?: CategoryChild[] };
type CategoryWithSection = { id: string; name: string; menuSection?: string; children: CategoryChild[] };
type Section = { id: string; name: string; sortOrder?: number };

export default function Sidebar() {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [categoryTree, setCategoryTree] = useState<CategoryWithSection[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [user, setUser] = useState<{ username: string; isAdmin: boolean; isModerator: boolean } | null>(null);

  useEffect(() => {
    fetch("/api/me", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => setUser(d.user))
      .catch(() => setUser(null));
  }, []);

  const FALLBACK_SECTIONS: Section[] = [
    { id: "latest", name: "Latest", sortOrder: 0 },
    { id: "community", name: "Community", sortOrder: 1 },
  ];

  function loadData() {
    const cacheBust = `_t=${Date.now()}`;
    const safeJson = (r: Response) =>
      r.text().then((t) => {
        try {
          return t ? JSON.parse(t) : {};
        } catch {
          return {};
        }
      });
    Promise.all([
      fetch(`/api/categories?${cacheBust}`, { cache: "no-store" }).then(safeJson),
      fetch(`/api/menu-sections?${cacheBust}`, { cache: "no-store" }).then(safeJson),
    ])
      .then(([catData, secData]) => {
        setCategoryTree(Array.isArray(catData?.tree) ? catData.tree : []);
        const secs = Array.isArray(secData?.sections) ? secData.sections : [];
        setSections(secs.length > 0 ? secs : FALLBACK_SECTIONS);
      })
      .catch(() => {
        setCategoryTree([]);
        setSections(FALLBACK_SECTIONS);
      });
  }

  useEffect(() => {
    loadData();
    const handler = () => loadData();
    window.addEventListener("categories-updated", handler);
    return () => window.removeEventListener("categories-updated", handler);
  }, []);

  useEffect(() => {
    const handler = () => {
      fetch("/api/me", { credentials: "include" })
        .then((r) => r.json())
        .then((d) => setUser(d.user))
        .catch(() => setUser(null));
    };
    window.addEventListener("user-updated", handler);
    return () => window.removeEventListener("user-updated", handler);
  }, []);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <aside
      className="glass-panel scrollbar-thin"
      style={{
        width: "260px",
        minWidth: "260px",
        height: "100vh",
        position: "sticky",
        top: 0,
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        borderRadius: 0,
        borderRight: "1px solid var(--glass-border)",
      }}
    >
      <Link
        href="/"
        style={{
          padding: "1rem",
          borderBottom: "1px solid var(--glass-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Image
          src="/logo.png"
          alt="Pull Aggro"
          width={150}
          height={150}
          style={{ objectFit: "contain" }}
        />
      </Link>

      {user && (
        <Link
          href={user.isAdmin ? "/admin" : `/u/${user.username}`}
          style={{
            display: "block",
            padding: "0.5rem 1rem",
            fontSize: "0.8rem",
            color: "var(--neon-blue-dim)",
            borderBottom: "1px solid var(--glass-border)",
          }}
        >
          {user.isAdmin ? "Admin" : user.isModerator ? "Moderator" : "Member"}
        </Link>
      )}

      <nav style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {sections.length > 0 && categoryTree.length > 0 ? (
          sections.map((sec, sectionIndex) => {
            const secIdNorm = String(sec.id || "").trim().toLowerCase() || "community";
            const catsInSection = categoryTree
              .filter((cat) => (cat.menuSection ?? "community").toLowerCase() === secIdNorm)
              .sort((a, b) => a.name.localeCompare(b.name));
            return (
              <div key={sec.id}>
                <div
                  style={{
                    background: "#000",
                    color: "var(--neon-blue-bright)",
                    padding: "0.5rem 1rem",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    textAlign: "left",
                    marginTop: sectionIndex > 0 ? "0.5rem" : 0,
                  }}
                >
                  {sec.name}
                </div>
                {catsInSection.map((cat) => {
                  const isOpen = openIds.has(cat.id);
                  return (
                    <div key={cat.id}>
                      <button
                        onClick={() => toggle(cat.id)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "0.5rem 1rem",
                          background: "transparent",
                          border: "none",
                          borderBottom: "1px solid var(--glass-border)",
                          color: "var(--neon-blue-bright)",
                          cursor: "pointer",
                          fontSize: "0.9rem",
                          textAlign: "left",
                          minWidth: 0,
                        }}
                      >
                        <span style={{ flex: 1, minWidth: 0, overflowWrap: "break-word", wordBreak: "break-word" }}>
                          {cat.name}
                        </span>
                        <span style={{ color: "var(--neon-blue-dim)", fontSize: "1rem", lineHeight: 1 }}>
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div
                          style={{
                            paddingLeft: "1rem",
                            paddingRight: "1rem",
                            paddingBottom: "0.5rem",
                            animation: "fadeIn 0.3s ease-out",
                          }}
                        >
                          {cat.children.map((ch) => (
                            <Link
                              key={ch.id}
                              href={`/c/${ch.id}`}
                              style={{
                                display: "block",
                                padding: "0.4rem 0",
                                fontSize: "0.85rem",
                                color: "var(--neon-blue-dim)",
                                overflowWrap: "break-word",
                                wordBreak: "break-word",
                              }}
                            >
                              {ch.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })
        ) : (
          <div style={{ padding: "1rem", fontSize: "0.8rem", color: "var(--neon-blue-dim)" }}>
            Loading menu...
          </div>
        )}
      </nav>
    </aside>
  );
}

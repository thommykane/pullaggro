import { db } from "../lib/db";
import { categories } from "../lib/db/schema";
import { menuSections } from "../lib/db/schema";
import { CATEGORY_TREE, MENU_SECTIONS } from "../lib/categories";
import { eq } from "drizzle-orm";

async function seed() {
  for (const sec of MENU_SECTIONS) {
    const exists = (await db.select().from(menuSections).where(eq(menuSections.id, sec.id))).length > 0;
    if (!exists) {
      await db.insert(menuSections).values(sec);
    }
  }
  for (const cat of CATEGORY_TREE) {
    const parentExists = (await db.select().from(categories).where(eq(categories.id, cat.id))).length > 0;
    if (!parentExists) {
      await db.insert(categories).values({
        id: cat.id,
        slug: cat.id,
        name: cat.name,
        parentId: null,
        sortOrder: 0,
        menuSection: cat.menuSection ?? "community",
      });
    }
    for (let i = 0; i < cat.children.length; i++) {
      const ch = cat.children[i];
      const childExists = (await db.select().from(categories).where(eq(categories.id, ch.id))).length > 0;
      if (!childExists) {
        await db.insert(categories).values({
          id: ch.id,
          slug: ch.slug,
          name: ch.name,
          parentId: cat.id,
          sortOrder: i,
        });
      }
    }
  }
  console.log("Categories and sections seeded.");
}

seed().catch(console.error).finally(() => process.exit(0));

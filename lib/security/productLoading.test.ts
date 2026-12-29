import {readFileSync} from "node:fs";
import {expect, it} from "vitest";

for (const file of ["app/marketplace/stores/[slug]/page.tsx",
  "components/store/StoreProductsSection.tsx", "components/store/AdminStoreReviewProducts.tsx"]) {
  it(file + " difiere las fotos de catálogo fuera de pantalla", () => {
    const images = readFileSync(file,"utf8").match(/<img\b[^>]+>/g) ?? [];
    const products = images.filter(tag => /src=\{(?:product\.imageUrls\[0\]|url)\}/.test(tag));
    expect(products.length).toBeGreaterThan(0);
    for (const tag of products) expect(tag).toContain('loading="lazy"');
  });
}

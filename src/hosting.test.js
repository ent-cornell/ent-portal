import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// vercel.json, as Vercel reads it. Vercel compiles each `source` into a regular expression; the
// patterns below are what these sources compile to, so the routing is checked without a deploy.
const vercel = JSON.parse(readFileSync(join(import.meta.dirname, "..", "vercel.json"), "utf8"));
const PHOTO =
  /^\/(images|studentbusinesses|ventures|headshots|headshots-[a-z]+[0-9]{4})\/(.+\..+)$/;
const PAGE = /^\/((?!api\/).*)$/;

describe("vercel.json", () => {
  it("routes the API first, then the site's photos, then the pages", () => {
    expect(vercel.rewrites.map(({ destination }) => destination)).toEqual([
      "/api/router?__route=:path*",
      "/api/router?__route=",
      "https://www.entcornell.com/:folder/:file",
      "/index.html",
    ]);
  });

  it("gets the site's photos from the site, and never a page or an API path", () => {
    for (const path of ["/headshots-fall2026/a.webp", "/ventures/logos/a.webp", "/images/a.webp"]) {
      expect(path).toMatch(PHOTO);
    }
    for (const path of ["/ventures", "/ventures/", "/api/portal/photos/abc", "/profile"]) {
      expect(path).not.toMatch(PHOTO);
    }
    expect("/api/portal/people").not.toMatch(PAGE);
    expect("/ventures").toMatch(PAGE);
  });
});

import { describe, expect, it } from "vitest";
import projectData from "./projects.json";
import { existsSync } from "node:fs";
import path from "node:path";

/** A flagged example entry may carry stub "#" links. */
function asPlaceholder(project: Record<string, unknown>): boolean {
  return project.placeholder === true;
}

/**
 * Guards the fallback: this JSON is what the user edits to add real
 * projects. A malformed entry must fail the build, not the site.
 */
const projects = projectData as unknown[];

describe("projects data contract", () => {
  it("holds between 1 and 6 entries", () => {
    expect(projects.length).toBeGreaterThanOrEqual(1);
    expect(projects.length).toBeLessThanOrEqual(6);
  });

  it("each entry is a complete, valid project", () => {
    const slugs: string[] = [];
    for (const raw of projects) {
      const project = raw as Record<string, unknown>;

      expect(project.slug, "slug").toEqual(expect.any(String));
      expect(project.title, "title").toEqual(expect.any(String));
      expect((project.title as string).length).toBeGreaterThan(0);

      expect(project.subtitle, "subtitle").toEqual(expect.any(String));
      expect((project.subtitle as string).length).toBeGreaterThan(0);

      expect(project.description, "description").toEqual(expect.any(String));
      expect((project.description as string).length).toBeGreaterThan(0);

      // Tags are grouped by side of the stack so each group can be labelled.
      const frontend = assertTagGroup(project.frontendTags, "frontendTags");
      const backend = assertTagGroup(project.backendTags, "backendTags");
      expect(
        frontend.length,
        "frontendTags needs at least one tag",
      ).toBeGreaterThanOrEqual(1);
      for (const tag of backend) {
        expect(frontend, `"${tag}" is listed in both groups`).not.toContain(tag);
      }

      // Real entries need real URLs; explicitly flagged placeholders may stub.
      const urlToMatchSha: string = asPlaceholder(project) ? "^#$" : "^https?://\\S+$";
      for (const key of ["repoFrontendUrl", "repoBackendUrl", "liveUrl"] as const) {
        expect(project[key], key).toEqual(
          expect.stringMatching(new RegExp(urlToMatchSha, "u")),
        );
      }

      // Files under public/ are served from the site root: "/img/x.png".
      // A "public/..." path would 404 once the site is built.
      const image = project.image as string;
      expect(image, "image").toEqual(
        expect.stringMatching(/^\/(img)\/\S+\.(png|jpe?g|webp|avif)$/u),
      );
      expect(existsSync(path.join("public", image)), `image file ${image} should exist`).toBe(
        true,
      );

      slugs.push(project.slug as string);
    }
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

/** Asserts a tag group is an array of unique, non-empty labels. */
function assertTagGroup(value: unknown, name: string): string[] {
  expect(value, name).toEqual(expect.any(Array));
  const tags = value as string[];
  for (const tag of tags) {
    expect(tag, `${name} entry`).toEqual(expect.any(String));
    expect(tag.trim().length, `${name} entry is blank`).toBeGreaterThan(0);
  }
  expect(new Set(tags).size, `${name} repeats a tag`).toBe(tags.length);
  return tags;
}

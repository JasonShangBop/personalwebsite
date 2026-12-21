import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { projects, getProjectBySlug } from "../app/projects/project-data.ts";
import { skills, experience, email } from "../app/profile.ts";

test("每个公开项目都有唯一的静态路径、封面和案例内容", () => {
  assert.ok(projects.length > 0);
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.equal(getProjectBySlug(p.slug), p);
    assert.ok(p.cardSummary && p.summary && p.sections.length && p.flow.length);
    for (const section of p.sections) {
      assert.ok(section.title);
      assert.ok(
        (section.type === "list" ? section.items : section.body).length,
      );
    }
    assert.equal(
      readFileSync("public/" + p.cover + ".webp").toString("ascii", 8, 12),
      "WEBP",
    );
  }
  assert.equal(getProjectBySlug("unknown"), undefined);
});
test("实习资料、技术栈与联系信息完整", () => {
  assert.ok(experience.every((e) => e.project && e.text && e.name));
  assert.equal(new Set(skills.map((s) => s[0])).size, skills.length);
  assert.ok(skills.every(([label, text]) => label && text));
  assert.match(email, /^[^@ ]+@[^@ ]+\.[^@ ]+$/);
});
test("下载版简历、占位头像和相册资源可用", () => {
  assert.equal(
    readFileSync("public/resume.pdf").toString("ascii", 0, 5),
    "%PDF-",
  );
  for (const name of ["avatar-placeholder", "ridges", "contour"])
    assert.match(readFileSync("public/" + name + ".svg", "utf8"), /^<svg\b/);
  for (const name of ["jason", "court", "forest", "album/life", "album/pet"])
    assert.equal(
      readFileSync("public/" + name + ".webp").toString("ascii", 8, 12),
      "WEBP",
    );
});

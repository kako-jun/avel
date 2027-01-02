import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

const BBS_HREF_WITH_LANG =
  "https://nostalgic.llll-ll.com/bbs?id={{ nostalgic_bbs_public_id | urlencode }}&lang={{ lang }}";
const BBS_HREF_WITHOUT_LANG =
  "https://nostalgic.llll-ll.com/bbs?id={{ nostalgic_bbs_public_id | urlencode }}";

test("templates/page.html BBS link carries the page language", () => {
  const template = read("templates/page.html");
  assert.ok(template.includes(BBS_HREF_WITH_LANG));
  assert.ok(!template.includes(`${BBS_HREF_WITHOUT_LANG}"`));
});

test("README copy-paste snippet BBS link carries the page language", () => {
  const readme = read("README.md");
  assert.ok(readme.includes(BBS_HREF_WITH_LANG));
  assert.ok(!readme.includes(`${BBS_HREF_WITHOUT_LANG}"`));
});

test("demo post snippet BBS link carries the page language", () => {
  const post = read("content/posts/comments-on-any-theme.ja.md");
  assert.ok(post.includes(BBS_HREF_WITH_LANG));
  assert.ok(!post.includes(`${BBS_HREF_WITHOUT_LANG}"`));
});

test("BBS image src stays language-neutral (no lang param)", () => {
  const template = read("templates/page.html");
  const img = template.match(/<img src="https:\/\/api\.nostalgic[^"]+"/);
  assert.ok(img, "expected a Nostalgic BBS image");
  assert.ok(!img[0].includes("lang="));
});

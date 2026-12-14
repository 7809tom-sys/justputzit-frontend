import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "..");
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("build safety regression", () => {
  it("does not resurrect the removed AUTH_API_KEY remote-code loader", () => {
    const vite = read("vite.config.ts");
    const pkg = read("package.json");
    expect(vite).not.toContain("AUTH_API_KEY");
    expect(vite).not.toContain("node-fetch");
    expect(vite).not.toContain("proxyInfo");
    expect(vite).not.toMatch(/\beval\s*\(/);
    expect(pkg).not.toContain("node-fetch");
    expect(pkg).not.toContain("dotenv");
    expect(pkg).not.toContain("node init");
    expect(pkg).toContain('"build:web": "vite build"');
  });

  it("keeps the tracked secret and bootstrap malware files out of the repo", () => {
    expect(existsSync(resolve(root, ".env"))).toBe(false);
    expect(existsSync(resolve(root, "init"))).toBe(false);
    const ignore = read(".gitignore");
    expect(ignore).toContain(".env");
    expect(ignore).toContain(".env.*");
    expect(ignore).toContain("!.env.example");
  });

});

import { Marked, Renderer, Tokens } from "marked";
import type { ProductSlug } from "@/config/products/types";

// Eagerly load Markdown files for each product using static paths
const kdmModules = import.meta.glob("../docs/kdm/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const kdcModules = import.meta.glob("../docs/kdc/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export interface DocMeta {
  slug: string;
  title: string;
  description?: string;
  eyebrow?: string;
  order: number;
}

export interface Doc extends DocMeta {
  html: string;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/`+/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function renderMarkdown(markdown: string): string {
  const parser = new Marked({
    renderer: {
      table(token: Tokens.Table) {
        return `<div class="doc-table-wrap">${Renderer.prototype.table.call(this, token)}</div>`;
      },
      heading(token: Tokens.Heading) {
        const html = Renderer.prototype.heading.call(this, token);
        const slug = slugifyHeading(token.text);
        return slug ? html.replace(/^<h(\d)>/, `<h$1 id="${slug}">`) : html;
      },
    },
  });

  return parser.parse(markdown, { async: false }) as string;
}

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (key) data[key] = value;
  }
  return { data, body: match[2] };
}

function parseModules(modules: Record<string, string>): Doc[] {
  return Object.entries(modules)
    .map(([path, raw]) => {
      const file = path.split("/").pop()!.replace(/\.md$/, "");
      const slug = file === "index" ? "" : file;
      const { data, body } = parseFrontmatter(raw);
      return {
        slug,
        title: (data.title ?? slug) || "Untitled",
        description: data.description,
        eyebrow: data.eyebrow,
        order: data.order ? Number(data.order) : 999,
        html: renderMarkdown(body),
      };
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

const kdmDocs = parseModules(kdmModules);
const kdcDocs = parseModules(kdcModules);

export function createDocsLoader(productSlug: ProductSlug) {
  if (productSlug !== "kdm" && productSlug !== "kdc") {
    throw new Error(`Invalid productSlug: ${productSlug}`);
  }
  const docs = productSlug === "kdm" ? kdmDocs : kdcDocs;
  const allDocs: Doc[] = docs;
  const docList: DocMeta[] = docs.map(({ html: _h, ...meta }) => meta);

  const getDoc = (slug: string): Doc | undefined => {
    return docs.find((d) => d.slug === slug);
  };

  return {
    allDocs,
    docList,
    getDoc,
  };
}

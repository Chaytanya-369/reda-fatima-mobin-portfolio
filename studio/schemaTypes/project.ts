import { defineArrayMember, defineField, defineType } from "sanity";
import { backdropImage, figure, lines } from "./fields";

export const categories = [
  { title: "Documentary", value: "documentary" },
  { title: "Screenwriting & Direction", value: "screenwriting" },
  { title: "Audio-Visual", value: "audiovisual" },
  { title: "Music Video", value: "music-video" },
  { title: "Photography", value: "photography" },
  { title: "Social Media Marketing", value: "social" },
  { title: "Journalism", value: "journalism" },
];

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "basics", title: "Basics", default: true },
    { name: "images", title: "Cover & images" },
    { name: "page", title: "Page content" },
    { name: "credits", title: "Credits & links" },
  ],
  fields: [
    defineField({ name: "title", title: "Title", type: "string", group: "basics", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "basics",
      description: "The end of the page address, e.g. “gharq” → /work/gharq/. Click Generate. Avoid changing it once published (old links would break).",
      options: { source: "title", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "order",
      title: "Position",
      type: "number",
      group: "basics",
      description: "Order on the site: 1 is shown first. Projects are numbered 01, 02 … in this order.",
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "act",
      title: "Type of work",
      type: "string",
      group: "basics",
      initialValue: "storyteller",
      options: {
        list: [
          { title: "Film / photography — shown in “Now showing” and the hero list", value: "storyteller" },
          { title: "Strategy / writing — shown under “In association with”", value: "strategist" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "category", title: "Category", type: "string", group: "basics", options: { list: categories }, validation: (r) => r.required() }),
    defineField({ name: "format", title: "Format", type: "string", group: "basics", description: "Short label, e.g. “Documentary” or “Audio-Visual · Photo story”.", validation: (r) => r.required() }),
    defineField({ name: "summary", title: "One-line summary", type: "text", rows: 3, group: "basics", description: "Shown on cards and in search results.", validation: (r) => r.required().max(240) }),
    lines("roles", "Reda’s roles", "e.g. Research, Direction, Editing.", "basics"),
    defineField({
      name: "accent",
      title: "Accent colour",
      type: "string",
      group: "basics",
      description: "A hex colour used for small highlights on this project, e.g. #9fb3a6.",
      initialValue: "#e03c31",
      validation: (r) => r.regex(/^#[0-9a-fA-F]{6}$/, { name: "hex colour" }),
    }),

    figure("cover", "Cover image", { required: true, caption: false, group: "images", description: "Used on cards, the home-page filmstrip and when the page is shared." }),
    backdropImage("backdrop", "Wide background image (optional)", "A wide still shown behind the title at the top of the page. Leave empty for a plain title.", "images"),
    figure("poster", "Poster (optional)", { caption: false, group: "images", description: "A real film poster, if there is one. Otherwise the cover image is used." }),

    defineField({
      name: "blocks",
      title: "Page content",
      type: "array",
      group: "page",
      description: "The project page, top to bottom. The first “Synopsis” block appears next to the poster. Use “Add item” to add text, galleries, a video, quotes and more; drag to reorder.",
      of: [
        defineArrayMember({ type: "lead" }),
        defineArrayMember({ type: "textSection" }),
        defineArrayMember({ type: "gallery" }),
        defineArrayMember({ type: "video" }),
        defineArrayMember({ type: "quotes" }),
        defineArrayMember({ type: "stats" }),
        defineArrayMember({ type: "bulletList" }),
        defineArrayMember({ type: "articleList" }),
      ],
    }),

    lines("recognition", "Recognition", "Festival selections and awards — only ones that are documented.", "credits"),
    defineField({ name: "credit", title: "Credit line", type: "text", rows: 3, group: "credits" }),
    defineField({
      name: "links",
      title: "Watch / view links",
      type: "array",
      group: "credits",
      of: [defineArrayMember({
        type: "object",
        name: "link",
        fields: [
          defineField({ name: "label", title: "Button text", type: "string", validation: (r) => r.required() }),
          defineField({ name: "href", title: "Link", type: "url", description: "Web link, or mailto:… for an email link.", validation: (r) => r.required().uri({ scheme: ["http", "https", "mailto"] }) }),
          defineField({ name: "note", title: "Small note (optional)", type: "string" }),
        ],
        preview: { select: { title: "label", subtitle: "href" } },
      })],
    }),
    defineField({
      name: "privateLinks",
      title: "Private links (not shown on the site)",
      type: "array",
      group: "credits",
      of: [{ type: "url" }],
      description: "For your reference only — e.g. Google Drive files that are not shared publicly yet.",
    }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "title", order: "order", format: "format", media: "cover" },
    prepare: ({ title, order, format, media }) => ({ title: `${order ? String(order).padStart(2, "0") + " · " : ""}${title}`, subtitle: format, media }),
  },
});

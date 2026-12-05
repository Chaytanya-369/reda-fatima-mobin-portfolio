import { defineArrayMember, defineField, defineType } from "sanity";
import { figure } from "./fields";

/** The building blocks of a project page, in the order they appear. */

export const lead = defineType({
  name: "lead",
  title: "Synopsis (opening paragraph)",
  type: "object",
  fields: [defineField({ name: "text", title: "Text", type: "text", rows: 4, validation: (r) => r.required() })],
  preview: { select: { t: "text" }, prepare: ({ t }) => ({ title: "Synopsis", subtitle: t }) },
});

export const textSection = defineType({
  name: "textSection",
  title: "Text section",
  type: "object",
  fields: [
    defineField({ name: "heading", title: "Heading (optional)", type: "string" }),
    defineField({ name: "body", title: "Text", type: "text", rows: 6, description: "Leave an empty line between paragraphs.", validation: (r) => r.required() }),
  ],
  preview: { select: { h: "heading", b: "body" }, prepare: ({ h, b }) => ({ title: h || "Text section", subtitle: b }) },
});

export const gallery = defineType({
  name: "gallery",
  title: "Image gallery",
  type: "object",
  fields: [
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      initialValue: "mosaic",
      options: {
        list: [
          { title: "Mosaic — 3 or 4 images in a staggered grid", value: "mosaic" },
          { title: "Filmstrip — a horizontal strip of film stills (any number)", value: "filmstrip" },
          { title: "Pair — 2 images side by side", value: "pair" },
          { title: "Full width — 1 large image", value: "full" },
          { title: "Sequence — numbered frames, alternating left/right (any number)", value: "sequence" },
          { title: "Surveillance — 3 images as camera monitors", value: "surveillance" },
          { title: "Phones — 2 screenshots in phone frames", value: "phones" },
          { title: "Squares — square social posts in a grid (4 works best)", value: "squares" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      description: "Drag to reorder. Click an image to change its description, caption or focal point.",
      of: [defineArrayMember(figure("image", "Image"))],
      options: { layout: "grid" },
      validation: (r) => r.min(1),
    }),
    defineField({ name: "caption", title: "Gallery caption (optional)", type: "string" }),
  ],
  preview: {
    select: { layout: "layout", caption: "caption", media: "images.0" },
    prepare: ({ layout, caption, media }) => ({ title: `Gallery — ${layout}`, subtitle: caption, media }),
  },
});

export const video = defineType({
  name: "video",
  title: "YouTube video",
  type: "object",
  fields: [
    defineField({ name: "youtube", title: "YouTube link", type: "string", description: "Paste the full YouTube link, e.g. https://www.youtube.com/watch?v=…", validation: (r) => r.required() }),
    defineField({ name: "title", title: "Video title", type: "string", validation: (r) => r.required() }),
    figure("poster", "Cover image (shown before the video plays)", { required: true, caption: false }),
  ],
  preview: { select: { title: "title", media: "poster" }, prepare: ({ title, media }) => ({ title: title || "Video", subtitle: "YouTube video", media }) },
});

export const quotes = defineType({
  name: "quotes",
  title: "Quotes from the film",
  type: "object",
  description: "Also shown in the “In their own words” carousel on the home page.",
  fields: [
    defineField({ name: "lines", title: "Quotes", type: "array", of: [{ type: "string" }], validation: (r) => r.min(1) }),
    defineField({ name: "cite", title: "Source line", type: "string", initialValue: "Subtitled lines from the film" }),
  ],
  preview: { select: { l: "lines.0" }, prepare: ({ l }) => ({ title: "Quotes", subtitle: l }) },
});

export const stats = defineType({
  name: "stats",
  title: "Figures",
  type: "object",
  fields: [
    defineField({
      name: "items",
      title: "Figures",
      type: "array",
      of: [defineArrayMember({
        type: "object",
        name: "stat",
        fields: [
          defineField({ name: "value", title: "Figure", type: "string", description: "e.g. ~70%" }),
          defineField({ name: "label", title: "Label", type: "string" }),
        ],
        preview: { select: { title: "value", subtitle: "label" } },
      })],
    }),
  ],
  preview: { select: { v: "items.0.value" }, prepare: ({ v }) => ({ title: "Figures", subtitle: v }) },
});

export const bulletList = defineType({
  name: "bulletList",
  title: "List",
  type: "object",
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string", validation: (r) => r.required() }),
    defineField({ name: "items", title: "Items", type: "array", of: [{ type: "string" }] }),
  ],
  preview: { select: { title: "heading" }, prepare: ({ title }) => ({ title: title || "List", subtitle: "List" }) },
});

export const articleList = defineType({
  name: "articleList",
  title: "List of articles",
  type: "object",
  description: "Lists articles from the “Articles” section.",
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "filter",
      title: "Which articles",
      type: "string",
      initialValue: "featured",
      options: { list: [{ title: "Featured articles", value: "featured" }, { title: "All other articles", value: "more" }], layout: "radio" },
    }),
    defineField({ name: "note", title: "Note under the list (optional)", type: "string" }),
  ],
  preview: { select: { title: "heading" }, prepare: ({ title }) => ({ title: title || "Articles", subtitle: "List of articles" }) },
});

export const blockTypes = [lead, textSection, gallery, video, quotes, stats, bulletList, articleList];

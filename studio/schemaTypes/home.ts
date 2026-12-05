import { defineArrayMember, defineField, defineType } from "sanity";
import { backdropImage, figure, lines } from "./fields";

const BOLD_HINT = "Tip: wrap words in **double asterisks** for bold or *single asterisks* for italics.";

const heading = (title = "Heading") => defineField({ name: "heading", title, type: "string" });
const intro = (title = "Intro text") => defineField({ name: "intro", title, type: "text", rows: 3, description: BOLD_HINT });
const section = (name: string, title: string, group: string, fields: ReturnType<typeof defineField>[]) =>
  defineField({ name, title, type: "object", group, options: { collapsible: true, collapsed: false }, fields });

const groupList = (name: string, title: string, group: string, description?: string) =>
  defineField({
    name,
    title,
    type: "array",
    group,
    description,
    of: [defineArrayMember({
      type: "object",
      name: "group",
      fields: [
        defineField({ name: "group", title: "Group name", type: "string" }),
        defineField({ name: "items", title: "Items", type: "array", of: [{ type: "string" }] }),
      ],
      preview: { select: { title: "group", items: "items" }, prepare: ({ title, items }) => ({ title, subtitle: (items || []).join(", ") }) },
    })],
  });

export const home = defineType({
  name: "home",
  title: "Home page",
  type: "document",
  groups: [
    { name: "hero", title: "Opening", default: true },
    { name: "about", title: "About" },
    { name: "journey", title: "Journey" },
    { name: "work", title: "Work" },
    { name: "process", title: "Process & skills" },
    { name: "recognition", title: "Recognition" },
    { name: "photography", title: "Photography" },
    { name: "writing", title: "Writing & contact" },
  ],
  fields: [
    section("hero", "Opening screen", "hero", [
      defineField({ name: "kicker", title: "Small line above the title", type: "string" }),
      defineField({ name: "title", title: "Big title", type: "string", description: "Keep it short — it is set very large." }),
      defineField({ name: "lead", title: "Paragraph under the title", type: "text", rows: 3 }),
      defineField({
        name: "reel",
        title: "Background slideshow",
        type: "array",
        description: "Wide, high-resolution stills that rotate behind the title. Link each one to a project so it lights up when that project is hovered in the list.",
        of: [defineArrayMember({
          type: "object",
          name: "slide",
          fields: [
            backdropImage("image", "Image"),
            defineField({ name: "project", title: "Project", type: "reference", to: [{ type: "project" }] }),
            defineField({ name: "label", title: "Label (top right)", type: "string", description: "e.g. “Gharq — Documentary”" }),
          ],
          preview: { select: { title: "label", media: "image" } },
        })],
      }),
    ]),

    section("about", "About", "about", [
      figure("screenImage", "Large “screen” image", { caption: false }),
      defineField({ name: "screenLabel", title: "Label above the screen", type: "string" }),
      defineField({ name: "screenCaption", title: "Subtitle on the screen", type: "string" }),
      figure("portrait", "Portrait", { caption: false }),
      figure("portraitInset", "Small second portrait", { caption: false }),
      defineField({ name: "portraitsCaption", title: "Caption under the portraits", type: "string" }),
      heading(),
      defineField({ name: "lead", title: "Opening sentence", type: "text", rows: 3, description: BOLD_HINT }),
      defineField({ name: "body", title: "Biography", type: "text", rows: 10, description: `Leave an empty line between paragraphs. ${BOLD_HINT}` }),
      defineField({
        name: "dimensions",
        title: "Three sides of the work",
        type: "array",
        of: [defineArrayMember({
          type: "object",
          name: "dimension",
          fields: [defineField({ name: "title", title: "Title", type: "string" }), defineField({ name: "body", title: "Text", type: "text", rows: 3 })],
          preview: { select: { title: "title", subtitle: "body" } },
        })],
      }),
    ]),

    section("journey", "Journey (screenplay page)", "journey", [
      heading(),
      defineField({ name: "note", title: "Note under the heading", type: "string" }),
      defineField({
        name: "scenes",
        title: "Scenes",
        type: "array",
        of: [defineArrayMember({
          type: "object",
          name: "scene",
          fields: [
            defineField({ name: "heading", title: "Scene heading", type: "string", description: "Screenplay style, e.g. INT. INDIAN SCHOOL OF BUSINESS — PRESENT DAY" }),
            defineField({ name: "action", title: "Action line", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "heading", subtitle: "action" } },
        })],
      }),
    ]),

    section("nowShowing", "“Now showing” filmstrip", "work", [heading()]),
    section("disciplines", "Disciplines (clapperboards)", "work", [heading(), intro()]),
    section("association", "In association with", "work", [heading(), defineField({ name: "statement", title: "Statement", type: "text", rows: 3, description: BOLD_HINT })]),
    section("index", "Index", "work", [heading()]),

    section("process", "Process", "process", [
      heading(),
      intro(),
      defineField({
        name: "stages",
        title: "Stages (timeline clips)",
        type: "array",
        of: [defineArrayMember({
          type: "object",
          name: "stage",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "body", title: "Text", type: "text", rows: 3 }),
            defineField({ name: "projects", title: "Related projects", type: "string", description: "e.g. Gharq · Crossroads" }),
            backdropImage("image", "Still shown on the monitor"),
          ],
          preview: { select: { title: "title", subtitle: "projects", media: "image" } },
        })],
      }),
    ]),
    groupList("skills", "Skills", "process"),
    groupList("kit", "Kit (camera & software)", "process"),

    section("recognition", "Recognition", "recognition", [
      heading(),
      defineField({ name: "lead", title: "Intro text", type: "text", rows: 3, description: BOLD_HINT }),
      defineField({
        name: "laurels",
        title: "Festival laurels",
        type: "array",
        description: "Only selections and awards that are documented.",
        of: [defineArrayMember({
          type: "object",
          name: "laurel",
          fields: [
            defineField({ name: "festival", title: "Festival", type: "string" }),
            defineField({ name: "role", title: "Selection / award", type: "string", description: "e.g. Official Selection" }),
            defineField({ name: "film", title: "Film", type: "string" }),
          ],
          preview: { select: { title: "festival", subtitle: "film" } },
        })],
      }),
    ]),
    section("voices", "“In their own words” carousel", "recognition", [heading()]),

    section("photography", "Photography", "photography", [
      heading(),
      intro(),
      defineField({
        name: "photos",
        title: "Photographs",
        type: "array",
        description: "Drag to reorder. Each photo opens full-screen when clicked.",
        of: [defineArrayMember({
          type: "object",
          name: "photo",
          fields: [
            figure("image", "Photo", { required: true }),
            defineField({
              name: "shape",
              title: "Shape on the contact sheet",
              type: "string",
              initialValue: "square",
              options: { list: ["wide", "tall", "portrait", "square"], layout: "radio", direction: "horizontal" },
            }),
          ],
          preview: { select: { title: "image.caption", subtitle: "shape", media: "image" } },
        })],
      }),
      defineField({
        name: "essay",
        title: "Photo essay button",
        type: "object",
        fields: [
          defineField({ name: "title", title: "Essay title", type: "string", description: "The button reads “View the <title> photo essay”." }),
          defineField({ name: "url", title: "Link", type: "url" }),
        ],
      }),
    ]),

    section("writing", "Writing", "writing", [heading(), intro()]),
    section("contact", "Contact", "writing", [heading(), intro()]),
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});

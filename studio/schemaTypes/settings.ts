import { defineField, defineType } from "sanity";
import { lines } from "./fields";

export const settings = defineType({
  name: "settings",
  title: "Site settings & contact",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tagline", title: "Tagline", type: "string", description: "Shown in the footer, e.g. “Filmmaker · Screenwriter · Creative Strategist”." }),
    defineField({ name: "role", title: "Current role", type: "string" }),
    defineField({ name: "organisation", title: "Current organisation", type: "string" }),
    defineField({ name: "seoTitle", title: "Browser tab & Google title", type: "string", validation: (r) => r.max(70) }),
    defineField({ name: "seoDescription", title: "Google description", type: "text", rows: 3, validation: (r) => r.max(170) }),
    defineField({
      name: "contact",
      title: "Contact details",
      type: "object",
      options: { collapsible: false },
      fields: [
        defineField({ name: "email", title: "Email", type: "string", validation: (r) => r.email() }),
        defineField({ name: "phone", title: "Phone", type: "string", description: "As it should appear, e.g. +91 91169 64079." }),
        defineField({ name: "linkedin", title: "LinkedIn link", type: "url" }),
        defineField({ name: "instagram", title: "Instagram link", type: "url" }),
        defineField({ name: "instagramHandle", title: "Instagram handle", type: "string", description: "e.g. @redabtwthelines" }),
      ],
    }),
    lines("organisations", "Organisations (credits roll)", "Shown scrolling under “In association with”."),
    defineField({ name: "authorPage", title: "ETBrandEquity author page", type: "url" }),
  ],
  preview: { prepare: () => ({ title: "Site settings & contact" }) },
});

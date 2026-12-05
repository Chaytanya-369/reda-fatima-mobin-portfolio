import { defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Headline", type: "string", validation: (r) => r.required() }),
    defineField({ name: "url", title: "Link to the article", type: "url", validation: (r) => r.required() }),
    defineField({ name: "date", title: "Published on", type: "date", validation: (r) => r.required() }),
    defineField({ name: "section", title: "Section", type: "string", description: "e.g. Marketing, Advertising, Digital." }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false, description: "Featured articles get a card on the home page (the first six) and appear first on the ETBrandEquity page." }),
    defineField({ name: "exclusive", title: "Exclusive", type: "boolean", initialValue: false, description: "Adds an “Exclusive” tag." }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { title: "title", date: "date", featured: "featured" },
    prepare: ({ title, date, featured }) => ({ title, subtitle: `${date || ""}${featured ? " · Featured" : ""}` }),
  },
});

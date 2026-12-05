import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes, singletons } from "./schemaTypes";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "your-project-id";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

export default defineConfig({
  name: "default",
  title: "Reda Fatma Mobin — Portfolio",
  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem().title("Home page").id("home").child(S.document().schemaType("home").documentId("home").title("Home page")),
            S.listItem().title("Site settings & contact").id("settings").child(S.document().schemaType("settings").documentId("settings").title("Site settings & contact")),
            S.divider(),
            S.listItem().title("Projects").schemaType("project").child(
              S.documentTypeList("project").title("Projects").defaultOrdering([{ field: "order", direction: "asc" }]),
            ),
            S.listItem().title("Articles (ETBrandEquity)").schemaType("article").child(
              S.documentTypeList("article").title("Articles").defaultOrdering([{ field: "date", direction: "desc" }]),
            ),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
    // Hide singletons from "Create new document".
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.includes(schemaType)),
  },

  document: {
    // Singletons can only be edited and published — not duplicated or deleted.
    actions: (input, context) =>
      singletons.includes(context.schemaType)
        ? input.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : input,
  },
});

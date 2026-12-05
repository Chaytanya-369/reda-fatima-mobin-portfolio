import { defineField } from "sanity";

/** An image with a focal point, required alt text and an optional caption. */
export const figure = (name: string, title: string, opts: { description?: string; required?: boolean; caption?: boolean; group?: string } = {}) =>
  defineField({
    name,
    title,
    type: "image",
    group: opts.group,
    description: opts.description,
    options: { hotspot: true },
    validation: opts.required ? (r) => r.required() : undefined,
    fields: [
      defineField({
        name: "alt",
        title: "Image description (alt text)",
        type: "string",
        description: "Describe what is in the picture for people who cannot see it, e.g. “A diver stands chest-deep in the river”. Required.",
        validation: (r) => r.required().error("Please describe the image."),
      }),
      ...(opts.caption === false
        ? []
        : [defineField({ name: "caption", title: "Caption (optional)", type: "string", description: "Shown under the image where the layout has room for it." })]),
    ],
  });

/** A decorative image (no alt text needed). */
export const backdropImage = (name: string, title: string, description?: string, group?: string) =>
  defineField({ name, title, type: "image", description, group, options: { hotspot: true } });

export const lines = (name: string, title: string, description?: string, group?: string) =>
  defineField({ name, title, type: "array", of: [{ type: "string" }], description, group, options: { layout: "list" } });

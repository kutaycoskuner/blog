import { defineCollection, z } from "astro:content";

// Define your blog collection
const blogCollection = defineCollection({
    // Optionally define schema for frontmatter
    schema: z.object({
        title: z.string(),
        created: z.date(),
        published: z.date().optional(),
        updated: z.date(),
        revision: z.number(),
        language: z.string(),
        visibility: z.boolean().optional(),
        sort_order: z.number().optional(),
    }),
});

export const collections = {
    blog: blogCollection,
    essays: blogCollection,
    tutorials: blogCollection,
    devlog: blogCollection,
    "collections/lecture_notes-2026-2fall-eoomp": blogCollection,
    "collections/lecture_notes-2026-2fall-technical_informatics": blogCollection,
    "collections/lecture_notes-2026-1spring-logic": blogCollection,
    "collections/lecture_notes-2026-1spring-linear_algebra": blogCollection,
    "collections/lecture_notes-2025-2fall-discrete_structures": blogCollection,
    "collections/lecture_notes-2025-2fall-analysis": blogCollection,
    "collections/standards": blogCollection,
    "collections/math": blogCollection,
    "collections/cpp": blogCollection,
};

import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

const SPEC_GROUPS = ['Design', 'Project Management', 'Structure', 'Flooring', 'Tiles & Faucets', 'Doors & Windows', 'Painting', 'Electrical'] as const;

const packages = defineCollection({
  loader: glob({ pattern: ['*.md', '!_*.md'], base: './src/content/packages' }),
  schema: z.object({
    name: z.string(),
    pricePerSqft: z.number().int().positive(),
    order: z.number(),
    highlight: z.boolean().default(false),
    keyHighlights: z.array(z.string()).max(3),
    specs: z.array(z.object({ group: z.enum(SPEC_GROUPS), items: z.array(z.string()) })),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: ['*.md', '!_*.md'], base: './src/content/services' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    order: z.number(),
    image: image(),
    summary: z.string(),
    listTitle: z.string().optional(),
    points: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: ['*.md', '!_*.md'], base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    location: z.string().optional(),
    status: z.enum(['completed', 'ongoing']),
    order: z.number().default(99),
    cover: image(),
    gallery: z.array(image()).default([]),
    beforeImage: image().optional(),
    afterImage: image().optional(),
    beforeLabel: z.string().default('Before'),
    afterLabel: z.string().default('After'),
    videoUrl: z.string().optional(),
    sqft: z.number().optional(),
    package: z.string().optional(),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: ['*.md', '!_*.md'], base: './src/content/testimonials' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    text: z.string(),
    photo: image().optional(),
    project: z.string().optional(),
  }),
});

const steps = defineCollection({
  loader: file('src/content/steps.json', { parser: (text) => JSON.parse(text).items }),
  schema: ({ image }) => z.object({ order: z.number(), title: z.string(), text: z.string(), image: image() }),
});

const partners = defineCollection({
  loader: file('src/content/partners.json', { parser: (text) => JSON.parse(text).items }),
  schema: ({ image }) => z.object({ kind: z.enum(['bank', 'client']), name: z.string(), logo: image() }),
});

const gallery = defineCollection({
  loader: file('src/content/gallery.json', { parser: (text) => JSON.parse(text).items }),
  schema: ({ image }) => z.object({ image: image(), alt: z.string(), order: z.number().default(999) }),
});

const tour = defineCollection({
  loader: file('src/content/tour.json', { parser: (text) => JSON.parse(text).items }),
  schema: ({ image }) => z.object({
    room: z.string(), order: z.number(), title: z.string(), line: z.string(), image: image(), focus: z.string().default('50% 50%'),
    // Optional: a room time-lapse turned into frames (scripts/make-frames.sh). Replaces the photo when set.
    video: z.object({ framesPath: z.string(), frameCount: z.number(), ext: z.string().default('webp') }).optional(),
  }),
});

export const collections = { tour, packages, services, projects, testimonials, steps, partners, gallery };

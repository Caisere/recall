import z from 'zod'

export const SingleImportSchema = z.object({
  url: z.url(),
})

export const BulkImportSchena = z.object({
  url: z.url(),
  search: z.string(),
})

export const extractsSchema = z.object({
  author: z.string().nullable(),
  publishedAt: z.string().nullable(),
})

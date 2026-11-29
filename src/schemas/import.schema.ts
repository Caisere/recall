import z from 'zod'

export const SingleImportSchema = z.object({
  url: z.url({ protocol: /^https?$/ }),
})

export const BulkImportSchena = z.object({
  url: z.url({ protocol: /^https?$/ }),
  search: z.string(),
})

export const extractsSchema = z.object({
  author: z.string().nullable(),
  publishedAt: z.string().nullable(),
})

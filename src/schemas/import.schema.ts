import z from 'zod'

export const SingleImportSchema = z.object({
  url: z.url(),
})

export const BulkImportSchena = z.object({
  url: z.url(),
  search: z.string(),
})

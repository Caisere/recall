import z from 'zod'

export const SingleImport = z.object({
  url: z.url(),
})

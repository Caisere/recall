import { prisma } from '#/db'
import { firecrawl } from '#/lib/firecrawl'
import { extractsSchema, SingleImportSchema } from '#/schemas/import.schema'
import { createServerFn } from '@tanstack/react-start'
import { getSessionFn } from './session'
import type z from 'zod'

export const scrapeUrlFn = createServerFn({ method: 'POST' })
  .validator(SingleImportSchema)
  .handler(async ({ data }) => {
    const session = await getSessionFn()
    const { url } = data
    // 1. save data in db
    const item = await prisma.savedItem.create({
      data: {
        url,
        userId: session.user.id,
        status: 'PROCESSING',
      },
    })

    try {
      // 2. perform firecrawl url scraping
      const result = await firecrawl.scrape(item.url, {
        formats: [
          'markdown',
          {
            type: 'json',
            schema: extractsSchema,
          },
        ],
        onlyMainContent: true,
      })

      const resultJsonData = result.json as
        z.infer<typeof extractsSchema> | null | undefined

      let publishedAt: Date | null = null

      if (resultJsonData?.publishedAt) {
        const parsed = new Date(resultJsonData.publishedAt)

        if (!isNaN(parsed.getTime())) {
          publishedAt = parsed
        }
      }

      // 3. update db with the scraped necessary data
      const updatedItem = await prisma.savedItem.update({
        where: {
          id: item.id,
          status: 'PROCESSING',
        },
        data: {
          title: result.metadata?.title,
          content: result.markdown,
          ogImage: result.metadata?.ogImage,
          author: result.json?.author,
          publishedAt: publishedAt,
          status: 'COMPLETED',
        },
      })

      return updatedItem
    } catch (error) {
      const failedItem = await prisma.savedItem.update({
        where: {
          id: item.id,
          status: 'PROCESSING',
        },
        data: {
          status: 'FAILED',
        },
      })

      return failedItem
    }
  })

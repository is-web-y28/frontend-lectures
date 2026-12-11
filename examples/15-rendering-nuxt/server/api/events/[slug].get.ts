import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug') || ''
  const records = JSON.parse(await readFile(resolve('data/events.json'), 'utf8'))
  console.info('Чтение события', slug)
  if (!Object.hasOwn(records, slug)) throw createError({ statusCode: 404 })
  const { title, room, description } = records[slug]
  return { title, room, description }
})

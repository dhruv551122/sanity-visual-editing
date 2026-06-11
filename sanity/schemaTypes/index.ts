import { type SchemaTypeDefinition } from 'sanity'
import { home } from './home'
import { aboutUs } from './about-us'
import blockContent from './object/blockContent'
import link from './object/link'
import seo from './object/seo'
export const schema: { types: SchemaTypeDefinition[] } = {
  types: [home, aboutUs, blockContent, link, seo],
}

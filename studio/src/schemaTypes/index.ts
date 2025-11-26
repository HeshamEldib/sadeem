import product from './documents/product'
import order from './documents/order'
import review from './documents/review'
import legalPage from './documents/legalPage'
import {blockContent} from './objects/blockContent'

// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/schema-types

export const schemaTypes = [
  // Singletons

  // Documents
  product,
  order,
  review,
  legalPage,
  // Objects
  blockContent,
]

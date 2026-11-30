export const SHOP_URL = 'https://shopee.co.th/luneor_shop'

export const LINE_ID = '@695ycqck'
export const LINE_URL = `https://line.me/R/ti/p/${LINE_ID}`
export const LINE_NAME = 'LUNEOR SHOP'

/** Opens the LINE OA chat with a pre-filled message, e.g. an order request. */
export function lineMessageUrl(text: string) {
  return `https://line.me/R/oaMessage/${encodeURIComponent(LINE_ID)}/?${encodeURIComponent(text)}`
}

export const PHONE = '080-332-9728'
export const PHONE_HREF = 'tel:0803329728'

/** Direct-order pricing (ordering via LINE / phone). Shopee prices follow the platform. */
export const PRODUCT = {
  volumeMl: 8,
  lastsWeeks: '4–6',
  price: 129,
  shippingPerBottle: 30
}

export const PROMO = {
  active: true,
  bottles: 3,
  fullPrice: 387,
  price: 339,
  shipping: 60,
  total: 399
}

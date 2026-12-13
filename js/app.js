'use strict'
shell()
const views={
  index:home,directions,nearby,routes:directory,'route-detail':routeDetail,
  guide,news,destinations,about,'guide-detail':article,'news-detail':article,'destination-detail':article
}
const events={
  index:bindSearch,directions:bindSearch,nearby:bindNearby,routes:bindDirectory,
  'route-detail':bindDirections,guide:bindListing,news:bindListing,destinations:bindListing
}
app.innerHTML=views[page]()
events[page]?.()
bindShell()

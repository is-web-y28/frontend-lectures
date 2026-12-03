import { toSearch } from './listParams'

export const eventId = 'frontend-meetup'
export const venue = 'Frontend Meetup'
export const listingRoute = '/events/:eventId/registrations'
export const detailsRoute = listingRoute + '/:registrationId'
export const listingPath = pathForEvent(eventId)
export const defaultSearch = toSearch({ q: '', minSeats: 2, page: 2 })

export function pathForEvent(id: string) {
  return '/events/' + encodeURIComponent(id) + '/registrations'
}

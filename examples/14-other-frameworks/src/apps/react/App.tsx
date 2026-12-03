import type { ReactNode } from 'react'
import { HashRouter, Link, Route, Routes } from 'react-router'
import { defaultSearch, detailsRoute, listingPath, listingRoute, venue } from '../../shared/routes'

export function App({ listing, details }: { listing: ReactNode; details?: ReactNode }) {
  return (
    <>
      <h1>{venue} · React</h1>
      <HashRouter>
        <nav className="toolbar" aria-label="Навигация">
          <Link to="/">Расписание</Link>
          <Link to={listingPath + defaultSearch}>Заявки · страница 2</Link>
        </nav>
        <Routes>
          <Route path="/" element={<p>Расписание Frontend Meetup</p>} />
          <Route path={listingRoute} element={listing} />
          {details && <Route path={detailsRoute} element={details} />}
        </Routes>
      </HashRouter>
    </>
  )
}

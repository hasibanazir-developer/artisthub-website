/* Route table. This module holds no hot-reloadable components of its own. */
/* oxlint-disable react/only-export-components */
import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import { RootLayout } from './layouts/RootLayout'
import RouteError from './pages/RouteError'
import Home from './pages/Home'

// Every page except Home is code-split and loaded on demand.
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ArtistsPage = lazy(() => import('./pages/ArtistsPage'))
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'))
import NotFound from './pages/NotFound'
const ArtistProfile = lazy(() => import('./pages/ArtistProfile'))
const LocationPage = lazy(() => import('./pages/LocationPage'))
const TicketsPage = lazy(() => import('./pages/TicketsPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const CreditsPage = lazy(() => import('./pages/CreditsPage'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'artists', element: <ArtistsPage /> },
      { path: 'artists/:slug', element: <ArtistProfile /> },
      { path: 'experience', element: <ExperiencePage /> },
      { path: 'gallery', element: <Navigate to="/#what-we-do" replace /> },
      { path: 'location', element: <LocationPage /> },
      { path: 'tickets', element: <TicketsPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'credits', element: <CreditsPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

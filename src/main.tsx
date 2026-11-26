import { StrictMode } from 'react'
import { createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from '@tanstack/react-router'
import { createRoot } from 'react-dom/client'
import { ExecutiveBoardPage } from './pages/executive-board-page'
import { HomePage } from './pages/home-page'
import { MemberPage } from './pages/member-page'
import { NotFoundPage } from './pages/not-found-page'
import { SponsorPage } from './pages/sponsor-page'
import { WhatIsNsbePage } from './pages/what-is-nsbe-page'
import './styles.css'

const rootRoute = createRootRoute({ component: Outlet, notFoundComponent: NotFoundPage })
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: HomePage })
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: '/what-is-nsbe', component: WhatIsNsbePage })
const memberRoute = createRoute({ getParentRoute: () => rootRoute, path: '/become-a-member', component: MemberPage })
const sponsorRoute = createRoute({ getParentRoute: () => rootRoute, path: '/sponsor', component: SponsorPage })
const boardRoute = createRoute({ getParentRoute: () => rootRoute, path: '/executive-board', component: ExecutiveBoardPage })

const routeTree = rootRoute.addChildren([indexRoute, aboutRoute, memberRoute, sponsorRoute, boardRoute])
const router = createRouter({ routeTree })

declare module '@tanstack/react-router' { interface Register { router: typeof router } }

createRoot(document.getElementById('root')!).render(<StrictMode><RouterProvider router={router} /></StrictMode>)

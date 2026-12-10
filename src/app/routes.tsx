import { createBrowserRouter } from 'react-router'
import { Layout } from './components'
import { EventsPage, HomePage, MenuPage, PrivatePage, ReservePage } from './pages'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'carte', Component: MenuPage },
      { path: 'soirees', Component: EventsPage },
      { path: 'reserver', Component: ReservePage },
      { path: 'privatisation', Component: PrivatePage },
    ],
  },
])

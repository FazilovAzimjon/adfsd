import Layout from "./Layout/Layout"
import NotFoundPage from "./pages/NotFoundPage"
import PageAbout from "./pages/PageAbout"
import PageContact from "./pages/PageContact"
import PageHome from "./pages/PageHome"
import { createBrowserRouter, RouterProvider } from 'react-router'
import PageLogin from "./pages/PageLogin"
import PageSingUp from "./pages/PageSingUp"
import PageAcount from "./pages/PageAcount"
import PageCart from "./pages/PageCart"
import PageWishits from "./pages/PageWishits"
import PAgeProductDetails from "./pages/PAgePrioductDetails"
import PageAllProduct from "./pages/PageAllProduct"
import PageCheckout from "./pages/PageCheckout"

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <PageHome />
        },
        {
          path: 'About',
          element: <PageAbout />
        },
        {
          path: 'Contact',
          element: <PageContact />
        },
        {
          path: 'Login',
          element: <PageLogin />
        },
        {
          path: 'Singup',
          element: <PageSingUp />
        },
        {
          path: '/account/:id',
          element: <PageAcount />
        },
        {
          path: 'Cart',
          element: <PageCart />
        },
        {
          path: 'Heart',
          element: <PageWishits />
        },
        {
          path: 'product/:id',
          element: <PAgeProductDetails />
        },
        {
          path: 'All',
          element: <PageAllProduct />
        },
        {
          path: 'Checkout',
          element: <PageCheckout />
        }
      ]
    },
    {
      path: "*",
      element: <NotFoundPage />
    }
  ])

  return <RouterProvider router={router} />
}

export default App
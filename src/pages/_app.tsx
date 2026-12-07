import "@/styles/globals.css";
import '@/components/nav/navigation.css' 
import '@/components/productcard.css'
import '@/pages/products/product.css'
import '@/pages/cart/cart.css'
import '@/pages/products/productdetails.css'
import '@/pages/home.css'
import '@/pages/contact/contact.css'
import '@/pages/about/about.css'
import '@/components/footer/footer.css'

import type { AppProps } from "next/app";
import { SearchProvider } from "./context/searchcontext";
import { CartProvider } from "./cartcontext/cartcontext";
import Navigation from "@/components/nav/Navigation";
import Footer from "@/components/footer/Footer";


export default function App({ Component, pageProps }: AppProps) {
  return(
  <SearchProvider>
    <CartProvider>
      <Navigation/>
    <Component {...pageProps} />
    <Footer/>

    </CartProvider>
  </SearchProvider>
  )
}

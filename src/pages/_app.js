import '@/styles/globals.css'
import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';
import 'react-spinner-animated/dist/index.css'
import Header from '@/components/Header';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Header/>
      <ToastContainer theme='dark' />
      <Component {...pageProps} />
    </>
  )
}

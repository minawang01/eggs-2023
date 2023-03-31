import Header from './Header'
import Head from 'next/head'
import { useSession } from 'next-auth/react'
import Countdown from './Countdown'

const Layout = props => {
  return (
  <div>
    <Head>
      <title>Columbia Senior Scramble 2023</title>
      <meta name="description" content="Scramble"></meta>
    </Head>
    <Header />
    <div className="d-flex justify-content-center">{props.children}</div>
  </div>
)}

export default Layout

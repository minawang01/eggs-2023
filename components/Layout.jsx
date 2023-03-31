import Header from './Header'
import Head from 'next/head'
import { useSession } from 'next-auth/react'

const Layout = props => {
  return (
  <div>
    <Head>
      <title>Columbia Senior Scramble 2023</title>
      <meta name="description" content="Scramble"></meta>
    </Head>

    <Header />
    <div className="layout">{props.children}</div>
    <style jsx>{`
      .layout {
        padding: 0 2rem;
      }
    `}</style>
  </div>
)}

export default Layout

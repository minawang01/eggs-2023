import Header from './Header'
import Head from 'next/head'
import Footer from './Footer'


const Layout = props => {
  return (
  <div>
    <Header/>
    <div className="d-flex justify-content-center">{props.children}</div>
  </div>
)}

export default Layout

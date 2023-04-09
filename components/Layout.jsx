import Header from './Header'

const Layout = props => {
  return (
  <div>
    <Header/>
    <div className="d-flex justify-content-center">{props.children}</div>
  </div>
)}

export default Layout

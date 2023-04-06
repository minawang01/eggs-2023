import Link from 'next/link'
import { useRouter } from 'next/router'
import { signOut, useSession } from 'next-auth/react'
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useState, useEffect } from 'react';
import styles from '../pages/styles/header.module.css'

const Countdown = dynamic(() => import("./Countdown"), { ssr: false });


const Header = () => {
  const {data: session} = useSession()
  const [profile, setProfile] = useState('/')
  const router = useRouter()
  const isActive = (pathname) => router.pathname === pathname

  const [hover, setHover] = useState(false)
  console.log(hover)

  const handleSignOut = () => {
    signOut({
      callbackUrl: '/auth/signin'
    })
  }

  useEffect(() => {
    async function getPhoto () {
      const result = await fetch('/api/get_picture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({id: session.user.id})
      })
      const res = await result.json()
      setProfile(res.data)
    }
    getPhoto()
  })


  return(
    <>
      {session?.user ? (
        <Navbar expand="lg" style={{backgroundColor: '#f6edee', marginTop: '-10px', paddingBottom: '0'}}>
        <Container>
          <Countdown/>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" style={{justifyContent: 'flex-end'}}>
            <Nav>
              <Nav.Link onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                  style={{
                    backgroundColor: hover ? '#e38eaf' : '#f6edee',
                    color: hover ? 'white' : 'rgb(118, 118, 118)',
                    textAlign: 'end'
                  }} href="/">Search</Nav.Link>
              <Nav.Link style={{textAlign: 'end'}} href="/list">Your Matches</Nav.Link>
              <NavDropdown bsClass={styles.noarrow} style={{textAlign: 'end'}} title={
                    <div className="pull-left">
                      <span >{session.user.uni}</span>
                        <img className="rounded-circle" 
                            src={profile} 
                            alt="profile pic"
                            style={{height: '30px', width: '30px', 'margin-left': '10px'}}
                        />
                        
                    </div>
                }  id="basic-nav-dropdown" align="end">
                <NavDropdown.Item
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                  style={{
                    backgroundColor: hover ? '#e38eaf' : '#f6edee',
                    color: hover ? 'white' : 'rgb(118, 118, 118)'
                  }}>
                    Edit Profile</NavDropdown.Item>
                <NavDropdown.Item onClick={handleSignOut}>
                  Sign Out
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      ) : (
        <>
          <Countdown/>
        </>
      )
    } 
    <style jsx>{`
      .noarrow::after {
        display: none !important;
      }
    `}</style>
    </>
  )
}


export default Header

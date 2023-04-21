import { useRouter } from 'next/router';
import { signOut, useSession } from 'next-auth/react'
import dynamic from 'next/dynamic';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useState, useEffect } from 'react';
import Router from 'next/router';
import { defaultPhoto } from '../lib/constants';


const Countdown = dynamic(() => import("./Countdown"), { ssr: false });


const Header = () => {
  const router = useRouter()
  const isActive = (pathname) => router.pathname === pathname

  const {data: session} = useSession()
  const [profile, setProfile] = useState(defaultPhoto)

  const handleSignOut = async () => {
    await signOut({
      callbackUrl: '/auth/signin'
    })
  }

  useEffect (() => {
    async function getPhoto () {
      if(session) {
        try {
          const result = await fetch('/api/get_picture', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({id: session.user.id})
          })
          const res = await result.json()
          if (res.data) {
            setProfile(res.data)
          }
        } catch(err) {
          //console.log(err)
        }
      }
    }
    getPhoto()
  }, [session])

  return(
    <>
      {session?.user ? (
        <Navbar expand="lg" style={{backgroundColor: '#f6edee', marginTop: '-10px', paddingBottom: '0'}}>
        <Container>
          <Countdown/>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" style={{justifyContent: 'flex-end'}}>
            <Nav>
              <Nav.Link 
                    style={{
                    marginLeft: '20px',
                    textAlign: 'end'
                  }} href="/">Search</Nav.Link>
              <Nav.Link style={{textAlign: 'end', marginLeft: '20px'}} onClick={() => Router.push('/invite')}>Invite</Nav.Link>
              <Nav.Link style={{textAlign: 'end', marginLeft: '20px'}} onClick={() => Router.push('/list')}>Your List</Nav.Link>
              <Nav.Link style={{textAlign: 'end', marginLeft: '20px'}} onClick={() => Router.push('/match_list')}>Your Matches</Nav.Link>
              <NavDropdown style={{textAlign: 'end', marginLeft: '20px'}} title={
                    <>
                      <span >{session.user.uni}</span>
                        <img className="rounded-circle" 
                            src={profile} 
                            alt="profile pic"
                            style={{height: '30px', width: '30px', marginLeft: '10px', objectFit: 'cover'}}
                        />
                    </>
                }  id="basic-nav-dropdown" align="end">
                <NavDropdown.Item onClick={() => Router.push('/onboarding')}>Edit Profile</NavDropdown.Item>
                <NavDropdown.Item onClick={() => Router.push('/explanation')}>Instructions</NavDropdown.Item>
                <NavDropdown.Item onClick={handleSignOut}>
                  Sign Out
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      ) : (
        <Navbar expand="lg" style={{backgroundColor: '#f6edee', marginTop: '-10px', paddingBottom: '0'}}>
        <Container>
          <Countdown/>
            <Nav>
              <Nav.Link 
                    style={{
                    marginLeft: '20px',
                    textAlign: 'end'
                  }} onClick={() => Router.push('/auth/signin')}>Sign In</Nav.Link>
            </Nav>
        </Container>
      </Navbar>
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

import Link from 'next/link'
import { useRouter } from 'next/router'
import { signOut, useSession } from 'next-auth/react'
import dynamic from 'next/dynamic';

const Countdown = dynamic(() => import("./Countdown"), { ssr: false });


const Header = () => {
  const {data: session} = useSession()
  const router = useRouter()

  const isActive = (pathname) => router.pathname === pathname

  const handleSignOut = () => {
    signOut({
      callbackUrl: '/auth/signin'
    })
  }

  return(
    <nav>
      <Countdown/>
      {session?.user ? (
        <div className="left">
        <Link href="/">
          <a className="bold" data-active={isActive('/')}>
            Icon
          </a>
        </Link>
        <button onClick={handleSignOut}>Sign Out</button>
      </div>
      ) : (
        <>
        </>
      )
    } 

      
      <style jsx>{`
        nav {
          display: flex;
          justify-content: center;
          width: 100vw;
          height: 70px;
        }

        .bold {
          font-weight: bold;
        }

        a {
          text-decoration: none;
          color: #000;
          display: inline-block;
        }

        .left a[data-active='true'] {
          color: gray;
        }

        a + a {
          margin-left: 1rem;
        }

        .right {
          margin-left: auto;
        }

        .right a {
          border: 1px solid black;
          padding: 0.5rem 1rem;
          border-radius: 3px;
        }
      `}</style>
    </nav>
  )
}

export default Header

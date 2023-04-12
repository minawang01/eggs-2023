import React, { useState, useRef, useEffect } from 'react'
import Router from 'next/router'
import Layout from '../../components/Layout'
import { signIn } from 'next-auth/react'
import styles from '../styles/signin.module.css'
import { useSession } from 'next-auth/react'
import ToastComponent from '../../components/ToastComponent'

const SignIn = () => {
  const [uni, setUNI] = useState('')
  const [password, setPassword] = useState('')
  const toastRef = useRef();
  const { data: session } = useSession()
  const [user, setUser] = useState(null)

  useEffect(() => {
    console.log(session)
    if (session?.user) {
      setUser(session.user)
    }
  }, [session])

  const submitData = async e => {
    e.preventDefault()
    try {
      const response = await signIn("credentials", {
        uni: uni,
        password: password,
        redirect: false,
      })
      if(response.error) {
        const error = JSON.parse(response.error)
        toastRef.current.showToast(error.message, "Error");
      } else {
        console.log("if statement")
        if (user?.status == 'onboarding') {
          await Router.push('/onboarding')
        } else {
          await Router.push('/')
        }    
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Layout>
      <div style={{position: 'fixed'}}>
      <ToastComponent ref={toastRef}/>
      </div>
      <div className={styles.page}>
        <form
          className={"d-flex justify-content-center flex-column"}
          onSubmit={submitData}>
          <h1 className={["d-flex justify-content-center", styles.login].join(' ')}>LOGIN</h1>
          <input
            autoFocus
            className={styles.textinput}
            onChange={e => setUNI(e.target.value)}
            placeholder="your uni"
            type="text"
            value={uni}
          />
          <br></br>
          <input
            className={styles.textinput}
            onChange={e => setPassword(e.target.value)}
            placeholder="your password"
            type="password"
            value={password}
          />
          <br></br>
          <input
            className={styles.submit}
            disabled={!uni || !password}
            type="submit"
            value="Scramble!"
          />
        </form>
        <div className={"d-flex align-items-center flex-column"}>
        <a className={["d-flex justify-content-center",styles.link].join(" ")} href="#" onClick={() => Router.push('/auth/signup')}>
              Create an Account
          </a>
        <a className={["d-flex justify-content-center",styles.link].join(" ")} href="#" onClick={() => Router.push('/enter_email')}>
              Forgot Password
          </a>
        <a className={["d-flex justify-content-center",styles.link].join(" ")} href="#" onClick={() => Router.push('/new_token')}>
              Resend Confirmation Link
        </a>

        </div>
      </div>
    </Layout>
  )
}

export default SignIn

import React, { useState, useRef } from 'react'
import Router from 'next/router'
import Layout from '../../components/Layout'
import { signIn } from 'next-auth/react'
import styles from '../styles/signin.module.css'
import ToastComponent from '../../components/ToastComponent'
import { DEMO, DEMO_UNI, DEMO_PASSWORD } from '../../lib/demo'

const SignIn = () => {
  const [uniInput, setUNI] = useState('')
  const [passwordInput, setPassword] = useState('')
  const toastRef = useRef();

  const submitData = async (e, creds) => {
    e.preventDefault()
    const uni = creds ? creds.uni : uniInput
    const password = creds ? creds.password : passwordInput
    if (!uni || !password) {
      toastRef.current.showToast("You haven't entered any login information", "FYI")
      return
    }

    try {
      const response = await signIn("credentials", {
        uni: uni.toLowerCase(),
        password: password,
        redirect: false,
      })
      if(response.error) {
        const error = JSON.parse(response.error)
        toastRef.current.showToast(error.message, "Error");
      } else {
        await Router.push(`/api/redirect/${uni.toLowerCase()}`)
      }
    } catch (error) {
      toastRef.current.showToast("There was an issue logging you in", "Error")
      //console.error(error)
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
          {DEMO && (
            <div className="d-flex flex-column align-items-center" style={{marginBottom: '30px', textAlign: 'center'}}>
              <p>This is a demo of Senior Scramble, a matching site for Columbia's class of 2023. All profiles are fake.</p>
              <input
                className={styles.submit}
                type="button"
                value="Try the demo"
                onClick={e => submitData(e, {uni: DEMO_UNI, password: DEMO_PASSWORD})}
              />
            </div>
          )}
          <input
            autoFocus
            className={styles.textinput}
            onChange={e => setUNI(e.target.value)}
            placeholder="your uni"
            type="text"
            value={uniInput}
          />
          <br></br>
          <input
            className={styles.textinput}
            onChange={e => setPassword(e.target.value)}
            placeholder="your password"
            type="password"
            value={passwordInput}
          />
          <br></br>
          <input
            className={styles.submit}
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
        <a className={["d-flex flex-wrap justify-content-center",styles.link].join(" ")} href="#" onClick={() => window.location.href = 'mailto:seniorscramble2023@gmail.com'}>
              Questions? Email us at <span style={{textDecoration:'underline', marginLeft: '10px'}}>seniorscramble2023@gmail.com</span>
        </a>
        </div>
      </div>
    </Layout>
  )
}

export default SignIn

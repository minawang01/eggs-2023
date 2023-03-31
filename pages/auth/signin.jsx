import React, { useState } from 'react'
import Router from 'next/router'
import Layout from '../../components/Layout'
import { signIn } from 'next-auth/react'
import styles from '../styles/signin.module.css'


const SignIn = () => {
  const [uni, setUNI] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setError] = useState('')

  const submitData = async e => {
    e.preventDefault()
    try {
      const {error, ok, status} = await signIn("credentials", {
        uni: uni,
        password: password,
        redirect: false,
      })
      if(ok && status==200) {
        return Router.push('/')
      } else {
        if(error == 'No User found') {
          setError(error)
        } else {
          let json = JSON.parse(error)
          if(json.type == 'InvalidPassword' || json.type == 'NoAccount') {
            setError(json.message)
          }
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Layout>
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
              Forgot Password
          </a>
          <a className={["d-flex justify-content-center",styles.link].join(" ")} href="#" onClick={() => Router.push('/auth/signup')}>
              Create an Account
          </a>
        </div>
        <br></br>
        {errorMessage.length > 0 && <div><span>{errorMessage}</span></div>}
      </div>
    </Layout>
  )
}

export default SignIn

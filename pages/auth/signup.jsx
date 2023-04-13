import React, { useState, useRef } from 'react'
import Router from 'next/router'
import Layout from '../../components/Layout'
import styles from '../styles/signup.module.css'
import ToastComponent from '../../components/ToastComponent'



const SignUp = () => {
  const [first_name, setFirstName] = useState('')
  const [last_name, setLastName] = useState('')
  const [uni, setUNI] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const toastRef = useRef();

  const submitData = async e => {
    e.preventDefault()
    if (!email || !uni || !password) {
      toastRef.current.showToast("You must add a uni, email, and password to sign up", "FYI")
      return
    }
    try {
      if (!uni.match(/^[A-Za-z0-9]*$/)) {
        toastRef.current.showToast("Your uni can only contain letters and numbers", "FYI")
        return
      }
      let trimmed_email = email.trim().toLowerCase().split('@')
      if(trimmed_email[0] != uni.toLowerCase() || (trimmed_email[1] != 'columbia.edu' && trimmed_email[1] != 'barnard.edu')) {
        toastRef.current.showToast("Please make sure that your email matches your uni and that it is a @columbia.edu or @barnard.edu email", "FYI")
        return
      }

      const body = { first_name: first_name.trim(), last_name: last_name.trim(), uni: uni, password: password, email: email.trim()}
      let response = await fetch(`/api/create_user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if(response.status==200) {
          const email_info = { uni: uni.toLowerCase(), email: email.trim() }
          const result = await fetch('/api/verify_email', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(email_info)
          })
          toastRef.current.showToast("An email verification link has been sent to your mailbox", "Success")
      } else {
        toastRef.current.showToast("This is already a user. Please log in instead.", "Error")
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
      <div className="page">
        <form
            className={"d-flex justify-content-center flex-column"}
            onSubmit={submitData}>
            <h1 className={["d-flex justify-content-center", styles.login].join(' ')}>Create an Account</h1>
            <input
              autoFocus
              className={styles.textinput}
              onChange={e => setFirstName(e.target.value)}
              placeholder="first name"
              type="text"
              value={first_name}
            />
            <br></br>
            <input
              className={styles.textinput}
              onChange={e => setLastName(e.target.value)}
              placeholder="surname"
              type="text"
              value={last_name}
            />
            <br></br>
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
              className={styles.textinput}
              onChange={e => setEmail(e.target.value)}
              placeholder="school email"
              type="email"
              value={email}
            />
            <br></br>
            <input
              className={styles.submit}
              type="submit"
              value="sign up!"
            />
          </form>
          <div style={{marginBottom: '100px'}} className={"d-flex align-items-center flex-column"}>
            <a className={["d-flex justify-content-center",styles.link].join(" ")} href="#" onClick={() => Router.push('/auth/signin')}>
              Login
            </a>
          </div>
      </div>
    </Layout>
  )
}

export default SignUp

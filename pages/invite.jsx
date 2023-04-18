import React, { useState, useRef } from 'react'
import Router from 'next/router'
import Layout from '../../components/Layout'
import styles from '../styles/signin.module.css'
import ToastComponent from '../../components/ToastComponent'
import { useSession } from 'next-auth/react'

const Invite = () => {
  const [uni, setUNI] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const { data: session } = useSession()
  const toastRef = useRef();

  const sendInvite = async e => {
    e.preventDefault()
    const trimmed_email = email.trim()
    if (!trimmed_email) {
      toastRef.current.showToast("You haven't entered an email to send an invitation to", "FYI")
      return
    }

    try {
        const trimmed_message = message.trim()
        

        const response = await fetch('/api/send_invite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify( {uni: session.user.uni, email: trimmed_email, message: trimmed_message} )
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

  const setNotification = async e => {

  }

  return (
    <Layout>
      <div style={{position: 'fixed'}}>
      <ToastComponent ref={toastRef}/>
      </div>
      <div className={styles.page}>
        <form
          className={"d-flex justify-content-center flex-column"}
          onSubmit={sendInvite}>
          <h1 className={["d-flex justify-content-center", styles.login].join(' ')}>Send an Invitation</h1>
          <input
            autoFocus
            className={styles.textinput}
            onChange={e => setEmail(e.target.value)}
            placeholder="email"
            type="text"
            value={email}
          />
          <br></br>
          <input
            autoFocus
            className={styles.textinput}
            onChange={e => setMessage(e.target.value)}
            placeholder="personalized message (optional)"
            type="text"
            value={message}
          />
          <input
            className={styles.submit}
            type="submit"
            value="Send Invite!"
          />
        </form>
        <form
          className={"d-flex justify-content-center flex-column"}
          onSubmit={setNotification}>
          <h1 className={["d-flex justify-content-center", styles.login].join(' ')}>Set a Notification</h1>
          <input
            autoFocus
            className={styles.textinput}
            onChange={e => setUNI(e.target.value)}
            placeholder="uni"
            type="text"
            value={uni}
          />
          <br></br>
          <input
            className={styles.submit}
            type="submit"
            value="Notify Me!"
          />
        </form>
      </div>
    </Layout>
  )
}

export default Invite

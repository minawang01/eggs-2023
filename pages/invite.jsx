import React, { useState, useRef } from 'react'
import Router from 'next/router'
import Layout from '../components/Layout'
import { useSession } from 'next-auth/react'
import ToastComponent from '../components/ToastComponent'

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
        console.log(response)
        const message = await response.json()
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
      e.preventDefault()
      console.log(uni)

  }

  return (
    <Layout>
      <div style={{position: 'fixed'}}>
      <ToastComponent ref={toastRef}/>
      </div>
      <div className="page">
        <div className={"d-flex justify-content-center flex-column"}>
          <h1 className="d-flex justify-content-center">Send an Invitation</h1>
          <input
            autoFocus
            //className={styles.textinput}
            onChange={e => setEmail(e.target.value)}
            placeholder="email"
            type="text"
            value={email}
          />
          <br></br>
          <input
            autoFocus
            //className={styles.textinput}
            onChange={e => setMessage(e.target.value)}
            placeholder="personalized message (optional)"
            type="text"
            value={message}
          />
          <button
            //className={styles.submit}
            onClick={sendInvite}
          >Send Invite!</button>
        </div>
        <div className={"d-flex justify-content-center flex-column"}>
          <h1 className="d-flex justify-content-center">Set a Notification</h1>
          <input
            autoFocus
            //className={styles.textinput}
            onChange={e => setUNI(e.target.value)}
            placeholder="uni"
            type="text"
            value={uni}
          />
          <br></br>
          <button
            //className={styles.submit}
            onClick={setNotification}
            type="submit"
          >Notify Me!</button>
        </div>
      </div>
    </Layout>
  )
}

export default Invite

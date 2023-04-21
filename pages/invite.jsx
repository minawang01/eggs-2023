import React, { useState, useRef } from 'react'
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
    const trimmed_email = email.toLowerCase().trim()
    const trimmed_message = message.trim()
    if (!trimmed_email) {
      toastRef.current.showToast("You haven't entered an email to send an invitation to", "FYI")
      return
    }

    if(!trimmed_email.contains("@columbia.edu") && !trimmed_email.contains("@barnard.edu")) {
      toastRef.current.showToast("You need to enter an email ending in columbia.edu or barnard.edu", "FYI")
      return
    }

    try {
        const response = await fetch('/api/send_invite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify( {uni: session.user.uni, email: trimmed_email, message: trimmed_message} )
        })
        const result = await response.json()
        if (response.status == 200) {
          toastRef.current.showToast(result.message, "Success")
          setEmail('')
          setMessage('')
        } else {
            toastRef.current.showToast(result.error, "Error");
        }
    } catch (error) {
      toastRef.current.showToast("There was an issue sending your invite", "Error")
      //console.error(error)
    }
  }

  const setNotification = async e => {
      e.preventDefault()
      const parsed_uni = uni.toLowerCase().trim()
      if (!parsed_uni || !parsed_uni.match(/^[A-Za-z0-9]*$/)) {
        toastRef.current.showToast("You need to enter a valid uni", "FYI")
        return
      }
      try {
        const notif = await fetch('/api/send_notification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({follower: session.user.uni, followee: parsed_uni })
        })
        const result = await notif.json()
        if (notif.status == 200) {
          toastRef.current.showToast(result.message, "Success")
          setUNI('')
        } else {
          toastRef.current.showToast(result.error, "Error");
        }
      } catch(err) {
        toastRef.current.showToast("There was an issue setting your notification", "Error")
      }

  }

  return (
    <Layout>
      <div style={{position: 'fixed'}}>
      <ToastComponent ref={toastRef}/>
      </div>
      <div className="page">
        <div className="d-flex justify-content-center flex-column login">
          <h1 className="d-flex justify-content-center">Send an Invitation</h1>
          <input
            autoFocus
            className="textinput"
            onChange={e => setEmail(e.target.value)}
            placeholder="email"
            type="email"
            value={email}
          />
          <br></br>
          <input
            autoFocus
            className="textinput"
            onChange={e => setMessage(e.target.value)}
            placeholder="personalized message (optional)"
            type="text"
            value={message}
          />
          <button
            className="submit"
            onClick={sendInvite}
          >Send Invite!</button>
        </div>
        <div className="d-flex justify-content-center flex-column login">
          <h1 className="d-flex justify-content-center">Set a Notification</h1>
          <input
            autoFocus
            className="textinput"
            onChange={e => setUNI(e.target.value)}
            placeholder="uni"
            type="text"
            value={uni}
          />
          <button
            className="submit"
            onClick={setNotification}
            type="submit"
          >Notify Me!</button>
        </div>
      </div>
      <style jsx>{`
        .page {
          display: flex;
          justify-content: center;
          flex-direction: column;
          width: 85vw;
        }
      
        .login {
          margin-bottom: 40px;
          margin-top: 40px;
          color: #e38eaf;
        }

        .textinput {
          padding: 0.5rem;
          border: 0rem;
          background-color: #f6edee;
          min-width: 250px;
          align-self: center;
          height: 50px;
        }
      
        .submit {
          width: 250px;
          align-self: center;
          margin-top: 20px;
          margin-bottom: 10px;
          border-radius: 0;
          border: 5px solid #f6edee;
          color: rgb(118, 118, 118);
          background-color: white;
          height: 50px;
        }
      `}</style>
    </Layout>
  )
}

export default Invite

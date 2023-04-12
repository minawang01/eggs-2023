import Layout from "../components/Layout"
import { useState, useRef } from "react"
import ToastComponent from "../components/ToastComponent"
import Router from "next/router"

const EnterEmail = () => {
    const [uni, setUNI] = useState('')
    const toastRef = useRef()

    const submitData = async e => {
        e.preventDefault()
        if(!uni) {
            toastRef.current.showToast("You haven't entered a valid uni!", "FYI")
            return
        }
        const result = await fetch('/api/reset_password', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({uni})
        })
        if (result.status == 200) {
            toastRef.current.showToast("Successfully sent you your password reset link", "Success")
        } else {
            const message = await result.json()
            toastRef.current.showToast(message.error, "Error")
        }
    }

    return (
        <Layout>
            <div style={{position: 'fixed'}}>
                <ToastComponent ref={toastRef}></ToastComponent>
            </div>
            <div className="page">
                <form
                className={"d-flex justify-content-center flex-column"}
                onSubmit={submitData}>
                <h1 className="d-flex justify-content-center login mb-2">Reset Password</h1>
                <p className="mx-5 mb-5">Enter your email for a password reset link</p>
                <input
                    autoFocus
                    className="textinput"
                    onChange={e => setUNI(e.target.value)}
                    placeholder="enter your uni"
                    type="text"
                    value={uni}
                />
                <br></br>
                <input
                    style={{color: 'rgb(118, 118, 118)'}}
                    className="submit"
                    type="submit"
                    value="Send Link"
                />
                </form>
                <a className="link d-flex align-self-center justify-content-center" onClick={() => Router.push('/auth/signin')}>
                    Login
                </a>
            </div>
        </Layout>
    )
}

export default EnterEmail
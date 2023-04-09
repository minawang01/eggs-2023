import Layout from "../components/Layout"
import { useState, useRef } from "react"
import ToastComponent from "../components/ToastComponent"
import Router from "next/router"

const EnterEmail = () => {
    const [uni, setUNI] = useState('')
    const toastRef = useRef()


    const submitData = async e => {
        e.preventDefault()
        console.log("sending")
        const result = await fetch('/api/reset_password', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({uni})
        })

    

    }
    return (
        <Layout>
            <div style={{position: 'absolute'}}>
                <ToastComponent ref={toastRef} header="Success"></ToastComponent>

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
                    className="submit"
                    disabled={!uni}
                    type="submit"
                    value="Send Link"
                />
                </form>
                <a className="link d-flex align-self-center justify-content-center" href="#" onClick={() => Router.push('/auth/signin')}>
                    Login
                </a>
            </div>
        </Layout>
    )
}

export default EnterEmail
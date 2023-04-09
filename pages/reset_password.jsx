import Layout from "../components/Layout"
import { useState, useRef } from "react"
import ToastComponent from "../components/ToastComponent"
import Router from "next/router"

const ResetPassword = () => {
    const [password, setPassword] = useState('')
    const [uni, setUNI] = useState('')
    const [login, setLogin] = useState(false)
    const toastRef = useRef()


    const submitData = async e => {
        e.preventDefault()
        const reset = await fetch('/api/update_password', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({uni, password})
        })
        if(reset.status == 200) {
            toastRef.current.showToast("Password Reset Successfully. Go to Login", "Success")
            setLogin(true)
        } else {
            toastRef.current.showToast("Unable to reset password at the moment. Try again later or regenerate your password reset token.", "Error")
        }
    }

    const handleClick = async e => {
        if(!login) {
            toastRef.current.showToast("You haven't entered the proper verification information")
        } else {
            await Router.push('/auth/signin')
        }
    }
    return (
        <Layout>
            <div style={{position: 'absolute'}}>
                <ToastComponent ref={toastRef}></ToastComponent>

            </div>
            <div className="page">
                <form
                className={"d-flex justify-content-center flex-column"}
                onSubmit={submitData}>
                <h1 className="d-flex justify-content-center login">Enter a New Password</h1>
                <input
                    autoFocus
                    className="textinput"
                    onChange={e => setUNI(e.target.value)}
                    placeholder="your UNI"
                    type="uni"
                    value={uni}
                />
                <br></br>
                <input
                    autoFocus
                    className="textinput"
                    onChange={e => setPassword(e.target.value)}
                    placeholder="password"
                    type="password"
                    value={password}
                />
                <br></br>
                <input
                    className="submit"
                    disabled={!password || !uni}
                    type="submit"
                    value="Reset Password"
                />
                </form>
                <a className="link d-flex align-self-center justify-content-center" href="#" onClick={() => Router.push('/auth/signin')}>
                    Login
                </a>
            </div>
        </Layout>
    )
}

export default ResetPassword
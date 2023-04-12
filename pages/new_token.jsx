import Layout from '../components/Layout'
import ToastComponent from '../components/ToastComponent'
import { useRef, useState } from 'react'
import Router from 'next/router'

const RegenerateToken = (props) => {
    const [uni, setUNI] = useState('')
    const [email, setEmail] = useState('')

    const toastRef = useRef()

    const submitData = async e => {
        e.preventDefault()
        if (!uni || !email) {
            toastRef.current.showToast("You must enter valid credentials to regenerate your token", "FYI")
            return
        }
        const result = await fetch('/api/verify_email', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({uni, email})
        }) 
        if(result.status==200) {
            toastRef.current.showToast("Successfully regenerated token! Check your email :)", "Success")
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
                <h1 style={{textAlign: 'center'}}className="d-flex justify-content-center login mb-2">Regenerate Email Confirmation</h1>
                <p className="mx-5 mb-5">Enter your email and UNI to regenerate your token</p>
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
                    className="textinput"
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your email"
                    type="email"
                    value={email}
                />
                <br></br>
                <input
                    style={{color:'rgb(118,118,118)'}}
                    className="submit"
                    type="submit"
                    value="Send Link"
                />
                </form>
                <a style={{marginBottom:'100px'}} className="link d-flex align-self-center justify-content-center" onClick={() => Router.push('/auth/signin')}>
                    Login
                </a>
            </div>
        </Layout>
    )

}

export default RegenerateToken
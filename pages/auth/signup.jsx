import React, { useState } from 'react'
import Router from 'next/router'
import Layout from '../../components/Layout'

const SignUp = () => {
  const [uni, setUNI] = useState('')
  const [password, setPassword] = useState('')

  const submitData = async e => {
    e.preventDefault()
    try {
      const body = { uni, password }
      let response = await fetch(`/api/user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      console.log("success")
      if(response.bodyUsed) {
        console.log(response)
      } else {
        console.log("user already exists. please log in")
        await Router.push('/signin')
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Layout>
      <div className="page">
        <form
          onSubmit={submitData}>
          <h1>Create Account</h1>
          <input
            autoFocus
            onChange={e => setUNI(e.target.value)}
            placeholder="your uni"
            type="text"
            value={uni}
          />
          <input
            onChange={e => setPassword(e.target.value)}
            placeholder="your password"
            type="password"
            value={password}
          />
          <br></br>
          <input
            disabled={!uni || !password}
            type="submit"
            value="Signup"
          />
          <a className="back" href="#" onClick={() => Router.push('/signin')}>
            Sign In
        </a>
        </form>
      </div>
      <style jsx>{`
      .page {
        background: white;
        padding: 3rem;
        display: flex;
        justify-content: center;
      }

      input[type='text'] {
        width: 100%;
        padding: 0.5rem;
        margin: 0.5rem 0;
        border-radius: 0.25rem;
        border: 0.125rem solid rgba(0, 0, 0, 0.2);
      }

      input[type='submit'] {
        background: #ececec;
        border: 0;
        padding: 1rem 2rem;
      }

      .back {
        margin-left: 1rem;
      }
    `}</style>
    </Layout>
  )
}

export default SignUp

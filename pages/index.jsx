import Layout from '../components/Layout'
import React, { useEffect, useState } from 'react'
import { makeSerializable } from '../lib/util'
import { useSession } from 'next-auth/react'
import StudentResult from '../components/StudentResult'
import css from 'styles/signin.css'

const Home = props => {
  const [uni, setUNI] = useState('')
  const [scramble, setScramble] = useState(true)
  const {data: session} = useSession()
  const [students, setStudents] = useState({
    loading: false, 
    data: [],
    error: false
  })

  const searchRequest =  async () => {
    let url = "/api/students?self="+session.user.uni+"&search="+uni
    let result = await fetch(url)
    let data = await result.json()
    await setStudents({
      loading: false,
      data: data,
      error: false
    })

  }
  /*useEffect(() => {
    setStudents({
      loading: false, 
      data: [],
      error: false
    })
    apiRequest()
  }, [])*/


  const handleSubmit = async e => {
    e.preventDefault()
    searchRequest()
  }


  return (
    <Layout>
      <div className="page">
        <h1>Innovation Assignment Home</h1>
        <button onClick={() => setScramble(true)}>Scramble</button>
        <button onClick={() => setScramble(false)}>Matches</button>
        {scramble ? 
          (
            <>
              <form onSubmit={handleSubmit}>
                <input
                    autoFocus
                    onChange={(e) => setUNI(e.target.value)}
                    placeholder="uni"
                    type="text"
                    value={uni}
                  />
                <input
                  disabled={!uni}
                  type="submit"
                  value="scramble"
                />
              </form>
              <div>
                  {students.data.map((s) => (
                    <StudentResult student={s}/>
                  ))}
              </div>
            </>
          ) : (
            <>
              <div>
                  Martching
              </div>
           </>
          )
        }
        
      </div>
      <style jsx>{`
        .post {
          background: white;
          transition: box-shadow 0.1s ease-in;
        }

        .post:hover {
          box-shadow: 1px 1px 3px #aaa;
        }

        .post + .post {
          margin-top: 2rem;
        }
      `}</style>
    </Layout>
  )
}

export default Home

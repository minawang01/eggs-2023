import Layout from '../components/Layout'
import React, { useEffect, useState } from 'react'
import { makeSerializable } from '../lib/util'
import { useSession } from 'next-auth/react'
import StudentResult from '../components/StudentResult'
import styles from './styles/index.module.css'
import Countdown from '../components/Countdown'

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
      <div className={styles.page}>
        <h1 className="d-flex justify-content-center">Senior Scramble!</h1>
        <Countdown/>
        <div className={styles.tab}>
          <button onClick={() => setScramble(true)}>Scramble</button>
          <button onClick={() => setScramble(false)}>Matches</button>
        </div>
       
        {scramble ? 
          (
            <div className="d-flex flex-column">
              <form onSubmit={handleSubmit}>
                <input
                    autoFocus
                    onChange={(e) => setUNI(e.target.value)}
                    placeholder="uni"
                    type="text"
                    value={uni}
                  />
                <input
                  type="submit"
                  value="scramble"
                />
              </form>
            <div>
              {students.data.length > 0 ? (
                <div className={"results"}>
                  { students.data.map((s, index) => (
                    <StudentResult key={index} student={s}/>
                  ))
                  }
                </div>
              ) : (
                <>
                No results
                </>
              )
              } 
            </div>
          </div>
          ) : (
            <>
              <div>
                  Martching
              </div>
           </>
          )
        }
        
      </div>
    </Layout>
  )
}

export default Home

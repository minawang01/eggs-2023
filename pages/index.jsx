import Layout from '../components/Layout'
import React, { useEffect, useState } from 'react'
import { makeSerializable } from '../lib/util'
import { useSession } from 'next-auth/react'
import StudentResult from '../components/StudentResult'
import styles from './styles/index.module.css'
import Searchbar from '../components/Searchbar'

const Home = props => {
  const [uni, setUNI] = useState('')
  const {data: session} = useSession()
  const [results, setResults] = useState({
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


  return (
    <Layout>
      <div className={styles.page}>
        <Searchbar setResult={(result) => setResults(result)}/>
      </div>
    </Layout>
  )
}

export default Home

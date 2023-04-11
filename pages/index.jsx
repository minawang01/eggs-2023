import Layout from '../components/Layout'
import React, { useState } from 'react'
import { useSession } from 'next-auth/react'
import ProfileCardComponent from '../components/ProfileCardComponent'
import Searchbar from '../components/Searchbar'
import prisma from '../lib/prisma'
import { searchExplanation,profilePillSelectConfig } from '../lib/constants'
import Router from 'next/router'
import { getServerSession } from 'next-auth'
import { authOptions } from './api/auth/[...nextauth]'
import { makeGetFileParams, s3 } from './api/s3'

const Home = ({profiles, scramble_list, notify_list}) => {
  const unis = profiles.map((elem) => elem['uni'])
  const {data: session} = useSession()
  const scramble_set = new Set(scramble_list)
  const notify_set = new Set(notify_list)
  const [results, setResults] = useState({
    query: '',
    data: profiles,
  })

  return (
    <Layout>
      <div className="page">
        
        <div className="d-flex flex-column justify-content-center">
          <Searchbar options={unis} setResult={(result) => setResults(result)}/>
          <div className="align-self-center" style={{width: 'fit-content'}}>*{searchExplanation}</div>
        </div>
        <div
          style={{fontSize: '20px'}}
          className="header mt-3 align-self-center">
            {results.query ? `Search results for '${results.query}'` : "Recently Joined Users!"}
        </div>
        <div style={{marginBottom: '100px'}} className="profile-container d-flex flex-wrap col-12 col-md-8 col-sm-10 justify-content-center align-self-center">
          {
            results.data.length > 0 ? results.data.map((profile, index) => {
              if(profile.uni != session?.user.uni) {
                return (
                  <ProfileCardComponent 
                    url={profile.url}
                    scramble={scramble_set.has(profiles.uni)}
                    notify={notify_set.has(profile.uni)} key={index} student={profile}
                    handleClick={()=> Router.push('/profile/'+profile.uni)}/>
                )
              }
            }) : <div>{`No results for ${results.query}`}</div>
          }
        </div>
      </div>
      <style jsx>{`
      .page {
        width: 85vw;
      }
      .profile-container {
        margin-top: 40px;
      }
      `}</style>
    </Layout>
  )
}

export const getServerSideProps = async (context) => {
  let profiles = await prisma.user.findMany({
    where: {
        status: 'confirmed'
    },
    orderBy: {
      created_date: 'desc'
    },
    select: profilePillSelectConfig
  })

  profiles = profiles.map((p) => {
    const prof_photo = p.profile_photo.filter((photo) => photo.active)
    const curr_photo = prof_photo[0]
    if(curr_photo) {
      //const params = makeGetFileParams(curr_photo?.key)
      p.url = `https://seniorscramblebucket.s3.us-east-2.amazonaws.com/${curr_photo.key}`//s3.getSignedUrl('getObject', params)
    }
    delete p.profile_photo
    return p
  })


  const session = await getServerSession(context.req, context.res, authOptions)
  const scramble_list = []
  const notify_list = []

  if (session) {
    profiles = profiles.filter((p) => p.uni != session.user.uni)
    const scrambles = await prisma.matches.findMany({
      where: {
        matcherUni: session.user.uni,
        end_date: null 
      },
    })
    for (let s in scrambles) {
      scramble_list.push(scrambles[s].matcheeUni)
      if (scrambles[s].send_anyways) {
        notify_list.push(scrambles[s].matcheeUni)
      }
    }
  }

  return { 
    props: 
      { profiles: profiles,
        notify_list: notify_list,
        scramble_list: scramble_list
      } 
  }
}

export default Home

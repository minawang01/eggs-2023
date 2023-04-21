import Layout from '../components/Layout'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import ProfileCardComponent from '../components/ProfileCardComponent'
import Searchbar from '../components/Searchbar'
import prisma from '../lib/prisma'
import { searchExplanation,profilePillSelectConfig } from '../lib/constants'
import Router from 'next/router'
import { getServerSession } from 'next-auth'
import { authOptions } from './api/auth/[...nextauth]'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons"


const Home = ({profiles, scramble_list, notify_list}) => {
  const {data: session} = useSession()
  const [page, setPage] = useState(1)
  const scramble_set = new Set(scramble_list)
  const notify_set = new Set(notify_list)
  const [results, setResults] = useState({
    query: '',
    data: profiles,
  })

  const getPage = () => {
    return page
  }
  

  useEffect(() => {
    async function apiSearch() {
      let url = `/api/students?search=${results.query}&page=${page}`
      let result = await fetch(url)
      result = await result.json()
      let r = {
        query: results.query,
        data: result
        }
      setResults(r)
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    apiSearch()
  }, [page])

  const pageRight = () => {
    if (results.data.length == 0) {
      return
    }
    setPage(page+1)
  }

  const pageLeft = () => {
    if (page == 1) {
      return
    }
    setPage(page-1)
  }

  return (
    <Layout>
      <div className="page">
        <div className="d-flex flex-column justify-content-center">
          <Searchbar getPage={getPage} setPage={(page) => setPage(page)} setResult={(result) => setResults(result)}/>
          <div className="align-self-center" style={{width: 'fit-content'}}>*{searchExplanation}</div>
        </div>
        <div
          style={{fontSize: '20px'}}
          className="header mt-3 align-self-center">
            {results.query ? `Search results for '${results.query}'` : "Recently Joined Users!"}
        </div>
        <div style={{marginTop: '30px'}} className="pagination-container d-flex flex-row justify-content-center">
          <FontAwesomeIcon style={{marginRight: '20px'}} icon={faChevronLeft} onClick={pageLeft}/>
          <FontAwesomeIcon style={{marginLeft: '20px'}} icon={faChevronRight} onClick={pageRight}/>
        </div>
        <div style={{marginBottom: '20px', marginTop: '10px'}} className="profile-container d-flex flex-wrap col-12 col-md-8 col-sm-10 justify-content-center align-self-center">
          {
            results.data.length > 0 ? results.data.map((profile, index) => {
              if(profile.uni != session?.user.uni) {
                return (
                  <ProfileCardComponent 
                    url={profile.url}
                    scramble={scramble_set.has(profile.uni)}
                    notify={notify_set.has(profile.uni)} key={index} student={profile}
                    handleClick={()=> Router.push('/profile/'+profile.uni)}/>
                )
              }
            }) : (
            <div>
              <br></br>
              <div className="d-flex justify-content-center">{`No results for ${results.query}`}</div>
              <br></br>
              <div style={{textAlign: 'center'}} className="d-flex justify-content-center">Don't see who you're looking for? Send them an invite and we'll notify you when they make an account :)</div>
              <br></br>
              <a className="d-flex justify-content-center link" href="#" onClick={() => Router.push('/invite')}>
                Send Invite!
              </a>
            </div>
            )
          }
        </div>
        <div style={{marginBottom: '100px'}} className="pagination-container d-flex flex-row justify-content-center">
          <FontAwesomeIcon style={{marginRight: '20px'}} icon={faChevronLeft} onClick={pageLeft}/>
          <FontAwesomeIcon style={{marginLeft: '20px'}} icon={faChevronRight} onClick={pageRight}/>
        </div>

      </div>
      <style jsx>{`
      .page {
        width: 85vw;
      }
      .profile-container {
        margin-top: 40px;
      }
      .link {
        color: #e38eaf;
        text-decoration: none;
        width: inherit;
      }
      a:hover {
        text-decoration: underline;
      }
      `}</style>
    </Layout>
  )
}

export const getServerSideProps = async (context) => {
  let profiles = await prisma.user.findMany({
    take: 50,
    where: {
      OR: [
        {
          status: {
            equals: 'active',
          },
        },
        { status: { equals: 'onboarding' } },
      ],
    },
    orderBy: {
      created_date: 'desc',
    },
    select: profilePillSelectConfig
  })

  profiles = profiles.map((p) => {
    const prof_photo = p.profile_photo.filter((photo) => photo.active)
    const curr_photo = prof_photo[0]
    if(curr_photo) {
      p.url = `${process.env.S3_BUCKET_LINK}${curr_photo.key}`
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

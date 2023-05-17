import Layout from '../../components/Layout'
import Router from 'next/router'
import { makeSerializable } from '../../lib/util'
import prisma from '../../lib/prisma';
import InfoComponent from '../../components/InfoComponent';
import { profileSelectConfig, profileInfo, infoToValue, defaultPhoto } from '../../lib/constants';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]';
import { useState, useRef } from 'react';
import { useSession } from 'next-auth/react';
import ToastComponent from "../../components/ToastComponent"
import { targetDate } from '../../lib/constants';



const Profile = ({profile, hasScrambled, sendAnyway, matchId, created_date, uri:signedURL}) => {
  const {data: session} = useSession()
  const [scramble, setScramble] = useState(hasScrambled)
  const [sendMatch, setNotify] = useState(sendAnyway)
  const [id, setID] = useState(matchId ? matchId : null)
  const toastRef = useRef()
  const errorMessage = "Unable to save changes"
  const successMessage = "Matches updated successfully"

  const apiRequest = async (url, body) => {
    const result = await fetch('/api/'+url, {
      method: 'POST',
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(body)
    })
    return result
  }

  const checkTimePassed = () => {
    /*let date = new Date()
    if (date >= targetDate) {
      toastRef.current.showToast("Matches have already been released! You are unable to change your options at this time!", "FYI")
      return false
    }*/
    if(!created_date) {
      return true
    }
    let date = new Date(created_date)
    if(date <= targetDate) {
      toastRef.current.showToast("You cannot select to un-notify or un-match someone that you matched in the first round!", "FYI")
      return false
    }
    return true
  }

  const handleScramble = async e => {
    e.preventDefault()
    if(!checkTimePassed()) {
      return
    }

    let body = {
      matcher: session.user.uni,
      matchee: profile.uni,
    }
    const result = await apiRequest('match', body)
    if(result.ok) {
      const fullRes = await result.json()
      if (!fullRes) {
        toastRef.current.showToast("You've exceeded the maximum number of people you can scramble with!", "FYI")
      } else  {
        toastRef.current.showToast(successMessage, "Success")
        setScramble(true)
        setID(fullRes.id)
      }
    } else {
      toastRef.current.showToast(errorMessage, "Error")
    }
  }

  const handleUnscramble = async e => {
    e.preventDefault()
    if(!checkTimePassed()) {
      return
    }
    const result = await apiRequest('unmatch', {id:id})
    if (result.ok) {
      toastRef.current.showToast(successMessage, "Success")
      setScramble(false)
      setNotify(false)
      setID(null)
    } else {
      toastRef.current.showToast(errorMessage, "Error")
    }
  }

  const handleDontNotify = async e => {
    e.preventDefault()
    if(!checkTimePassed()) {
      return
    }
    const body = {
      id: id,
      send_anyways: false
    }
    const result = await apiRequest('update_match', body)
    if (result.ok) {
      setNotify(false)
      toastRef.current.showToast(successMessage, "Success")
    } else {
      toastRef.current.showToast(errorMessage, "Error")
    }
  }

  const handleNotify = async (e) => {
    e.preventDefault()
    if(!checkTimePassed()) {
      return
    }

    let date = new Date()
    if(date <= targetDate) {
      toastRef.current.showToast("You must be scrambling someone if you plan on notifying them!", "Error")
    } else {
      const body = {
        matcher: session.user.uni,
        matchee: profile.uni,
        send_anyways: true
      }
      const result = await apiRequest('match', body)
      if (result.ok) {
        setNotify(true)
        toastRef.current.showToast(successMessage, "Success")
      } else {
        toastRef.current.showToast(errorMessage, "Error")
      }
    }
  }

  return (
    <Layout>
      <div style={{position: 'fixed'}}>
        <ToastComponent ref={toastRef}/>
      </div>
      <div className="page d-flex flex-column px-md-5">
        <div className="d-flex flex-column justify-content-end">
          <div className="header d-flex justify-content-center">{profile.uni}</div>
          <div className="tag-container align-self-center justify-content-center d-flex mt-3">
            {
              [scramble, sendMatch].map((bool, index) => {
                if(index == 0) {
                  if (scramble) {
                    return (
                      <div style={{width: 'fit-content', paddingLeft: '10px', paddingRight: '10px', marginRight: '10px', marginLeft: '10px'}} className="tag input">#scrambled</div>
                    )
                  }
                } else {
                  if (sendMatch) {
                    return (
                      <div style={{width: 'fit-content', paddingLeft: '10px', paddingRight: '10px', marginLeft: '10px', marginRight: '10px'}} className="tag input">#will notify</div>
                    )
                  }
                }
              })
            }
          </div>
          <img src={signedURL ? signedURL : defaultPhoto } className="mt-5 mb-5 mr-lg-5 mr-5 rounded-circle"></img>
          
        </div>
        {
          (session?.user && session?.user.uni != profile.uni) ?
            (
              <div className="d-flex flex-row justify-content-evenly mb-5">
                {
                  scramble && created_date && new Date(created_date) <= targetDate ?  (
                    <button className="button scramble-btn" onClick={handleUnscramble}>UnScramble!</button>  
                  ) : 
                  (
                    <button className="button scramble-btn" onClick={handleScramble}>Scramble!</button>
                  )
                }
                {
                  sendMatch ? (
                    <button className="button scramble-btn" onClick={handleDontNotify}>Don't Notify!</button>
                  ) : (
                    <button className="button scramble-btn" onClick={handleNotify}>Notify!</button>
                  )
                }
              </div>
            ) :
            (
              <></>
            )
        }
        <div className="info-container d-flex flex-column">
          {
            profileInfo.map((element, index) => {
              if(profile[element]) {
                return (
                  <>
                    <InfoComponent key={index} label={infoToValue[element]} value={profile[element]}/>
                  </>
                )
              }
            })
          }
          <br></br>
        </div>
        <button className="back button back-btn-global" onClick={async ()=> await Router.push('/')}>Back to Search</button>
      </div>
      <style jsx>{`
        .page {
          width: 80vw;
        }
        .scramble-btn {
          height: 50px;
          width: 140px;
          font-size: 15px;
        }
        .scramble-btn:first-child {
          margin-right: 10px
        }
        .scramble-btn:last-child {
          margin-left: 10px
        }

        .save-btn {
          font-size: 15px;
          height: 40px;
          width: 120px;
          margin-bottom: 5vh;
        }

        .back {
          bottom: 0;
          position: sticky;
          height: 5vh;
          margin-top: 15px;
          left: 0;
        }

        img {
          aspect-ratio: 1/1;
          height: 200px;
          width: 200px;
          align-self: center;
          object-fit: cover;
        }
      `}</style>
    </Layout>
  )
}

export const getServerSideProps = async (context) => {
  const id = Array.isArray(context.params.id) ? context.params.id[0] : context.params.id
  const profile = await prisma.user.findUnique({
    where: { uni: id },
    select: profileSelectConfig
  })
  const session = await getServerSession(context.req, context.res, authOptions)


  let matched = null
  if (session?.user) {
    matched = await prisma.matches.findFirst({
      where: {
        matcherUni: session.user.uni ,
        matcheeUni: id,
        end_date: null,
      },
      orderBy: {
        created_date: 'desc',
      },
    })
  }

  let signedURL =  null

  if (profile.photo) {
    signedURL = `${process.env.S3_BUCKET_LINK}${profile.photo}`
  }
  

  let hasMatched = matched ? true : false
  let sendAnyway = matched && matched?.send_anyways ? true : false
  let matchId = matched ? matched.id : null
  let created_date = matched ? matched.created_date : null

  return { 
    props: 
      { profile: {...makeSerializable(profile)},
        hasScrambled: hasMatched,
        sendAnyway: sendAnyway,
        matchId: matchId,
        uri: signedURL,
        created_date: created_date
      } 
  }
}

export default Profile

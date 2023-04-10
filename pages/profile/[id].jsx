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
import { makeGetFileParams, s3 } from '../api/s3';
import ToastComponent from "../../components/ToastComponent"


const Profile = ({profile, hasScrambled, sendAnyway, matchId, uri:signedURL}) => {
  const {data: session} = useSession()
  const [scramble, setScramble] = useState(hasScrambled)
  const [sendMatch, setNotify] = useState(sendAnyway)
  const [id, setID] = useState(matchId ? matchId : null)
  console.log(id)
  const toastRef = useRef()
  const errorMessage = "Unable to save changes"
  const successMessage = "Matches updated successfully"

  /*const save = async e => {
    e.preventDefault()
    let url = ""
    let body = null
    if(id) {
      if(scramble == hasScrambled) {
        // modify existing match
        body = {
          id: id,
          send_anyways: sendMatch
        }
        url = 'update_match'
      } else {
        if(scramble) {
          // create new scramble + close the old one if it existed
          body = {
            matcher: session.user.uni,
            matchee: profile.uni,
            old_match: id,
            send_anyways: sendMatch
          }
          url = 'match'
        } else {
          // kill old match
          body = {
            id: id,
          }
          url = 'unmatch'
        }
      }
    } else if (scramble != hasScrambled) {
      // create a match
      if (scramble) {
        url = 'match'
        body = {
          send_anyways: sendMatch,
          matcher: session.user.uni,
          matchee: profile.uni,
          old_match: null,
        }
      } 
    }
    const result = await fetch('/api/'+url, {
      method: 'POST',
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(body)
    })
    const res = await result.json()
    if(res) {
      if(url=='unmatch') {
        id = null
      }
      hasScrambled = scramble
      sendAnyway = sendMatch
    } else {
      console.log("error")
    }
  }*/

  const apiRequest = async (url, body) => {
    const result = await fetch('/api/'+url, {
      method: 'POST',
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(body)
    })
    console.log(result)
    return result
  }

  const handleScramble = async e => {
    e.preventDefault()
    let body = {}
    if (id) {
      body = {
        matcher: session.user.uni,
        matchee: profile.uni,
        old_match: id,
      }
    } else {
      body = {
        matcher: session.user.uni,
        matchee: profile.uni,
        old_match: null,
      }
    }
    const result = await apiRequest('match', body)
    if (result.ok) {
      toastRef.current.showToast(successMessage, "Success")
      setScramble(true)
      const res = await result.json()
      console.log(res)
      setID(res.id)
    } else {
      toastRef.current.showToast(errorMessage, "Error")
    }
  }

  const handleUnscramble = async e => {
    e.preventDefault()
    const result = await apiRequest('unmatch', {id:id})
    console.log("hellO")
    console.log(result)
    if (result.status == 200) {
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
    const body = {
      id: id,
      send_anyways: false
    }
    const result = await apiRequest('update_match', body)
    console.log(result)
    if (result.ok) {
      setNotify(false)
      toastRef.current.showToast(successMessage, "Error")
    } else {
      toastRef.current.showToast(errorMessage, "Error")
    }
  }

  const handleNotify = async (e) => {
    e.preventDefault()
    if(!scramble) {
      toastRef.current.showToast("You must be scrambling someone if you plan on notifying them!", "Error")
    } else {
      const body = {
        id: id,
        send_anyways: true
      }
      const result = await apiRequest('update_match', body)
      console.log(result)
      if (result.ok) {
        setNotify(true)
        toastRef.current.showToast(successMessage, "Error")
      } else {
        toastRef.current.showToast(errorMessage, "Error")
      }
    }
  }

  return (
    <Layout>
      <div style={{position: 'absolute'}}>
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
                      <div style={{width: 'fit-content', paddingLeft: '10px', paddingRight: '10px', marginLeft: '10px', marginRight: '10px'}} className="tag input">#notified</div>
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
                  scramble ?  (
                    <button className="button scramble-btn" onClick={handleUnscramble}>UnScramble!</button>  
                  ) : 
                  (
                    <button className="button scramble-btn" onClick={handleScramble}>Scramble!</button>
                  )
                }
                {
                  sendMatch ? (
                    <button className="button scramble-btn" onClick={handleDontNotify} disabled={!scramble}>Don't Notify!</button>
                  ) : (
                    <button className="button scramble-btn" onClick={handleNotify} disabled={!scramble}>Notify!</button>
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
        {
          (session?.user && session?.user.uni != profile.uni) ? (
            <button
              style={{
                border: '5px solid #f6edee',
                backgroundColor: 'white'}}
              className="button save-btn align-self-center"
              //onClick={()}
              disabled={(scramble == hasScrambled) && (sendMatch == sendAnyway)}>
              Save
            </button>
          ) :
          (
            <></>
          )
        }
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

  console.log(profile)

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
  console.log(matched)

  let key = null
  for (let photo in profile.profile_photo) {
    if(photo.active){
      key = photo.key
    }
  }

  const signedURL =  null

  if (key) {
    const params = makeGetFileParams(key)
    signedURL = s3.getSignedUrl('getObject', params)
  }
  

  let hasMatched = matched ? true : false
  let sendAnyway = matched && matched?.send_anyways ? true : false
  let matchId = matched ? matched.id : null

  console.log(matchId)

  return { 
    props: 
      { profile: {...makeSerializable(profile)},
        hasScrambled: hasMatched,
        sendAnyway: sendAnyway,
        matchId: matchId,
        uri: signedURL
      } 
  }
}

export default Profile

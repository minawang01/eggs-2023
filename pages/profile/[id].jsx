import Layout from '../../components/Layout'
import Router from 'next/router'
import { makeSerializable } from '../../lib/util'
import prisma from '../../lib/prisma';
import InfoComponent from '../../components/InfoComponent';
import Image from 'next/image';
import { profileSelectConfig, profileInfo, infoToValue } from '../../lib/constants';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]';
import { useState } from 'react';
import { useSession } from 'next-auth/react';

const Profile = ({profile, hasScrambled, sendAnyway, id}) => {
  const {data: session} = useSession()
  const [scramble, setScramble] = useState(hasScrambled)
  const [sendMatch, setSendMatch] = useState(sendAnyway)

  const save = async e => {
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
    console.log(result)
    const res = await result.json()
    console.log(res)
    if(res) {
      if(url=='unmatch') {
        id = null
      }
      /*  sendAnyway = false
        hasScrambled = false
      } else {
        id = res.id
        hasScrambled = true
        sendAnyway = res.send_anyways
      }*/
      hasScrambled = scramble
      sendAnyway = sendMatch
    } else {
      console.log("error")
    }
  }

  return (
    <Layout>
      <div className="page d-flex flex-column width-60">
        <div className="d-flex justify-content-center">{profile.uni}</div>
        <Image src={profile.pic_uri ? profile.pic_uri : '/'} height={150} width={150}></Image>
        <div className="d-flex flex-row justify-content-evenly mb-5">
          {
            scramble ?  (
              <button className="button scramble-btn" onClick={() => {setScramble(false); setSendMatch(false)}}>UnScramble!</button>  
            ) : 
            (
              <button className="button scramble-btn" onClick={() => setScramble(true)}>Scramble!</button>
            )
          }
          {
            sendMatch ? (
              <button className="button scramble-btn" onClick={() => setSendMatch(false)} disabled={!scramble}>Don't Send Match!</button>
            ) : (
              <button className="button scramble-btn" onClick={() => setSendMatch(true)} disabled={!scramble}>Send Match!</button>
            )
          }
        </div>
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
        <button
          className="button save-btn"
          onClick={save}
          disabled={(scramble == hasScrambled) && (sendMatch == sendAnyway)}>
          Save
        </button>
        <button className="back button back-btn-global" onClick={async ()=> await Router.push('/')}>Back to Search</button>
      </div>
      <style jsx>{`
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
        }

        .back {
          bottom: 0;
          position: absolute;
          width: 100vw;
          height: 5vh;
          left: 0;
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
  
  const matched = await prisma.matches.findFirst({
    where: {
      matcherUni: session.user.uni ,
      matcheeUni: id,
      end_date: null,
    },
    orderBy: {
      created_date: 'desc',
    },
  })

  let hasMatched = matched ? true : false
  let sendAnyway = matched && matched.send_anyways ? true : false
  let matchId = matched ? matched.id : null

  return { 
    props: 
      { profile: {...makeSerializable(profile)},
        hasScrambled: hasMatched,
        sendAnyway: sendAnyway,
        id: matchId
      } 
  }
}

export default Profile

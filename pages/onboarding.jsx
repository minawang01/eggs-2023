import React, { useState, useRef} from 'react'
import Router from 'next/router'
import Layout from '../components/Layout'
import styles from './styles/onboarding.module.css'
import DropdownComponent from '../components/Dropdown'
import { schoolDropdown, zodiacDropdown, profileSelectConfig, defaultPhoto } from '../lib/constants'
import { useSession } from 'next-auth/react'
import { getServerSession } from 'next-auth/next';
import prisma from '../lib/prisma'
import { makeSerializable } from '../lib/util'
import { authOptions } from './api/auth/[...nextauth]'
import { makePutFileParams, s3 } from './api/s3'
import ToastComponent from '../components/ToastComponent'


const Onboarding = ({profile, url, onboarding}) => {
  console.log(profile)
  const [school, setSchool] = useState(profile.school ? profile.school : '')
  const [major, setMajor] = useState(profile.major ? profile.major : '')
  const [minor, setMinor] = useState(profile.minor ? profile.minor : '')
  const [quote, setQuote] = useState(profile.quote ? profile.quote : '')
  const [instagram, setInstagram] = useState(profile.instagram ? profile.instagram : '')
  const [zodiac, setZodiac] = useState(profile.zodiac ? profile.zodiac : '')
  const [sexual_orientation, setSexualOrientation] = useState(profile.sexual_orientation ? profile.sexual_orientation : '')
  const [file, setFile] = useState()
  const [uri, setURI] = useState(url ? url : defaultPhoto)
  const {data: session} = useSession()
  const toastRef = useRef()
  const fileRef = useRef()

  const submitData = async e => {
    e.preventDefault()
    try {
      if(file) {
        await uploadPicture()
      }
      let updates = {school, major, minor, quote, instagram, zodiac, sexual_orientation}
      let data = {}
      for (let key in updates) {
        if (updates[key] != profile[key]) {
            data[key] = updates[key]
        }
      }
      if (Object.keys(data).length === 0) {
        if (!file) {  
          toastRef.current.showToast("Profile updated :)", "Success")
        }
        setTimeout(async () => {
          if (onboarding) {
            await Router.push('/explanation')
          } else {
            await Router.push('/')
          }
        }, 2200)
      } else {
        const id = session.user.id
        const response = await fetch('/api/update_user', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({id, data})
        })
        if(response.status==200) {
          toastRef.current.showToast("Profile updated :)", "Success")
          setTimeout(async () => {
            if (onboarding) {
              await Router.push('/explanation')
            } else {
              await Router.push('/')
            }
          }, 2200)
        }
      } 
    } catch (error) {
      toastRef.current.showToast("Unable to save updates to profile", "Error")
    }
  }

  const uploadPicture = async e => {
    const new_key = [session.user.uni, file.name].join("_")
    const uploadParams = makePutFileParams(new_key, file)
    s3.upload(uploadParams, async (err, data) => {
      if (err) {
        toastRef.current.showToast("Error uploading your profile photo", "Error")
      } else {
        const body = {
          id: session.user.id,
          new_key: new_key,
        }
        console.log(body)
        const result = await fetch('/api/upload_picture', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        })
        if (result.status == 200) {
          toastRef.current.showToast("Profile successfully updated :)", "Success")
        } else {
          toastRef.current.showToast("Error uploading your profile photo", "Error")
        }
      }
    })
  }

  return (
    <Layout>
      <div style={{position: 'fixed'}}>
        <ToastComponent ref={toastRef}/>
      </div>
      <div className="page d-flex justify-content-center">
        <h1 className={["d-flex justify-content-center", styles.login].join(' ')}>Hey, {session?.user.uni}, help your peers get to know you!</h1> 
        <form className={["d-flex align-self-center flex-column col-10 col-md-6", styles.form].join(' ')}>
          <div className={[styles.img_container, "d-flex align-self-center flex-column"].join(" ")}>
            <img src={uri} className={["rounded-circle", styles.profile].join(" ")}/>
            <button 
              onClick={(e) => {e.preventDefault(); fileRef.current.click()}} 
              className={["button mt-4", styles.button].join(' ')}>
                {url ? "Update my profile photo" : "Add a profile photo"}
              </button>
            <input ref={fileRef} className={styles.file_input} id="file-input" type="file" 
              onChange={(e) => {
                setFile(e.target.files[0]);
                setURI(URL.createObjectURL(e.target.files[0]))
                }}/>
          </div>
          <br></br>
          <input
            className={styles.textinput}
            onChange={e => setSexualOrientation(e.target.value)}
            placeholder="sexuality/sexual orientation"
            type="text"
            value={sexual_orientation}
          />
          <br></br>
          <DropdownComponent title={school ? school : schoolDropdown.title} options={schoolDropdown.options} handleClick={(selection) => setSchool(selection)}/>
          <br></br>
          <input
            className={styles.textinput}
            onChange={e => setMajor(e.target.value)}
            placeholder="major"
            type="text"
            value={major}
          />
          <br></br>
          <input
            className={styles.textinput}
            onChange={e => setMinor(e.target.value)}
            placeholder="minor/concentration"
            type="text"
            value={minor}
          />
          <br></br>
          <input
            className={styles.textinput}
            onChange={e => setInstagram(e.target.value)}
            placeholder="@[instagram_handle]"
            type="text"
            value={instagram}
          />
          <br></br>
          <DropdownComponent title={zodiacDropdown.title} options={zodiacDropdown.options} handleClick={(selection) => setZodiac(selection)}/>
          <br></br>
          <textarea
            className={styles.bio}
            onChange={e => setQuote(e.target.value)}
            placeholder="add a senior quote (how should we remember you?)"
            value={quote}
          />
          <br></br>
          <button className={styles.submit} onClick={submitData}>save</button>
          <button
            className={[styles.submit, "mt-2"].join(' ')} onClick={async (e) => {e.preventDefault(); onboarding ? await Router.push('/explanation') : await Router.push('/')}}
          >{onboarding ? "i'll do it later" : "cancel"}</button>
        </form>
        <div className="py-5"></div>
      </div>
    </Layout>
  )
}

export const getServerSideProps = async (context) => {
  const session = await getServerSession(context.req, context.res, authOptions)
  const profile = await prisma.user.findUnique({
    where: {
      id: session.user.id
    },
    select: profileSelectConfig
  })
  let wasOnboarding = false

  if (profile.status == 'onboarding') {
    wasOnboarding = true
    await prisma.user.update({
      where: {
        id: session.user.id,
      },
      data: {
        status: 'active'
      }
    })
  }

  
  let url = ''

  const photos = profile.profile_photo.filter((photo) => photo.active)
  if (photos.length > 0) {
    const curr_photo = photos[0]
    url = `${process.env.S3_BUCKET_LINK}${curr_photo.key}`
  }

  return { 
    props: 
      { profile: {...makeSerializable(profile)},
        url: url,
        onboarding: wasOnboarding
      } 
  }
}

export default Onboarding

import React, { useState } from 'react'
import Router from 'next/router'
import Layout from '../../components/Layout'
import styles from '../styles/onboarding.module.css'
import Image from 'next/image'
import DropdownComponent from '../../components/Dropdown'
import { schoolDropdown } from '../../lib/constants'


const SignUp = () => {
  const [school, setSchool] = useState('')
  const [major, setMajor] = useState('')
  const [minor, setMinor] = useState('')
  const [bio, setBio] = useState('')
  const [file, setFile] = useState() 
  const [uri, setURI] = useState('/default_img.png')

  const submitData = async e => {
    e.preventDefault()
    console.log(school)
    console.log(major)
    console.log(minor)
    console.log(bio)
    return

    try {
      await uploadPicture()
      let pic_uri = null
      if (uri!='/default_img.png') {
        pic_uri = uri
      }
      const body = {school, major, minor, bio, pic_uri}
      const response = await fetch('/api/update_user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body
      })
      if(response.status==200) {
        await Router.push('/')
      } 
    } catch (error) {
      console.error(error)
    }
  }

  const uploadPicture = async e => {
    console.log(file instanceof File)
    /*const body = {
      name: file.name,
      type: file.type
    }*/
    const fd = new FormData()
    fd.append("image", file)
    const result = await fetch('/api/upload_picture', {
      method: 'POST',
      body: fd
    })
    console.log(result)
  }

  const getPicture = async e => {
    const response = await fetch(`/api/get_picture`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    })
    let result = await response.json()
    setURI(result.data)
  }

  return (
    <Layout>
      <div className={styles.page}>        
        <form className={["d-flex justify-content-center flex-column", styles.form].join(' ')}>
        <h1 className={["d-flex justify-content-center", styles.login].join(' ')}>Create an Account</h1>
            {/*}
            <div className={[styles.img_container, "d-flex align-self-center position-relative"].join(" ")}>
              <img src={uri} className={["rounded-circle", styles.profile].join(" ")}/>
              <input className={styles.file_input} id="file-input" type="file" onChange={(e) => setFile(e.target.files[0])}/>
            </div>
  <br></br>{*/}
            <DropdownComponent title={schoolDropdown.title} options={schoolDropdown.options} handleClick={(selection) => setSchool(selection)}/>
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
            <textarea
              className={styles.bio}
              onChange={e => setBio(e.target.value)}
              placeholder="your bio (rizz it up)"
              value={bio}
            />
            <input
              className={styles.submit}
              type="submit"
              value="save"
              onClick={submitData}
            />
            <button
              className={[styles.submit, "mt-2"].join(' ')} onClick={async () => await Router.push('/')}
            >i'll do it later</button>
          </form>
      </div>
    </Layout>
  )
}

export default SignUp

import React, { useEffect, useState } from 'react'
import Router from 'next/router'
import Layout from '../../components/Layout'
import styles from '../styles/onboarding.module.css'
import DropdownComponent from '../../components/Dropdown'
import SelectComponent from '../../components/SelectComponent'
import { schoolDropdown, majorDropdown, zodiacDropdown } from '../../lib/constants'
import { useSession } from 'next-auth/react'


const Onboarding = () => {
  const [school, setSchool] = useState('')
  const [major, setMajor] = useState('')
  const [minor, setMinor] = useState('')
  const [quote, setQuote] = useState('')
  const [instagram, setInstagram] = useState('')
  const [zodiac, setZodiac] = useState('')
  const [file, setFile] = useState()
  const [uri, setURI] = useState('/default_img.png')
  const {data: session} = useSession()

  const submitData = async e => {
    e.preventDefault()
    try {
      const res = await uploadPicture()
      const updates = {school, major, minor, quote, instagram, zodiac}
      if(res) {
        updates.key = res
      }
      const id = session.user.id
      console.log(id)
      const response = await fetch('/api/update_user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({id, updates})
      })
      if(response.status==200) {
        await Router.push('/')
      } 
    } catch (error) {
      console.error(error)
    }
  }

  const uploadPicture = async e => {
    const fd = new FormData()
    fd.append("file", file)
    fd.append("uni", session.user.uni)
    const result = await fetch('/api/upload_picture', {
      method: 'POST',
      body: fd
    })
    const {status, data} = await result.json()
    if(status == 'ok') {
      return data
    } else {
      console.log("error")
    } 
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
          <h1 className={["d-flex justify-content-center", styles.login].join(' ')}>Help us get to know you!</h1> 
          <div className={[styles.img_container, "d-flex align-self-center position-relative"].join(" ")}>
            <img src={uri} className={["rounded-circle", styles.profile].join(" ")}/>
            <input className={[styles.file_input, "button"].join(" ")} id="file-input" type="file" 
              onChange={(e) => {
                setFile(e.target.files[0]);
                setURI(URL.createObjectURL(e.target.files[0]))
                }}/>
          </div>
          <br></br>
          <DropdownComponent title={schoolDropdown.title} options={schoolDropdown.options} handleClick={(selection) => setSchool(selection)}/>
          <br></br>
          <SelectComponent options={majorDropdown} handleClick={(selection) => setMajor(selection)}/>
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
            className={[styles.submit, "mt-2"].join(' ')} onClick={async (e) => {e.preventDefault(); await Router.push('/')}}
          >i'll do it later</button>
        </form>
        <div className="py-5"></div>
      </div>
    </Layout>
  )
}

export default Onboarding

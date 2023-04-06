
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSearch } from "@fortawesome/free-solid-svg-icons"
import { useState } from "react"
import { useSession } from 'next-auth/react'

const Searchbar = props => {
    const {setResult} = props
    const [uni, setUni] = useState('')
    const {data: session} = useSession()


    const handleSubmit = async e => {
        e.preventDefault()
        if(uni.trim() == 'suggested' || uni.trim() == 'Suggested') {
            getRecommendations()
        } else {
            searchStudent()
        }
        
    }
    
    const searchStudent = async () => {
        let url = "/api/students?self="+session.user.uni+"&search="+uni
        let result = await fetch(url)
        let data = await result.json()
        console.log(data)
        setResult(data)
    }

    const getRecommendations = async () => {
        console.log("geting recommendations")
    }

    return (
            <form onSubmit={handleSubmit} className="row flex-row justify-content-center mt-md-5">
                <input 
                    autoFocus
                    className="input searchbar col-md-6 col-11 col-xl-5 flex-wrap"
                    type="text"
                    placeholder="Search uni or type 'suggested' for recommendations"
                    onChange={(e)=>setUni(e.target.value)}
                    value={uni}> 
                    </input>
                <button type="submit" className="input search-btn justify-content-center align-items-center col-1"><FontAwesomeIcon icon={faSearch} /></button>
                <style jsx>{`
                    form {
                        height: 50px;
                        width: 100vw;
                        flex-wrap: nowrap;
                    }
                    .searchbar {
                        border: 0px;
                        padding-left: 20px;
                        padding-right: 5px;
                    }

                    .search-btn {
                        border: 0px;
                        width: 50px;
                        border-left: 1px solid rgb(118, 118, 118, 0.3);
                    }

                    i {
                        position: absolute;
                        right: 0;
                    }
                `}</style>
            </form>
    )
}

export default Searchbar
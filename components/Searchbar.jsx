
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSearch } from "@fortawesome/free-solid-svg-icons"
import { useState, useEffect } from "react"

const Searchbar = props => {
    const {setResult, options} = props
    const [uni, setUni] = useState('')
    const [dropdownOptions, setDropdown] = useState([])

    useEffect(() => {
        const filter = options.filter((item) => {
            const searchTerm = uni.toLowerCase()
            return searchTerm && item.startsWith(searchTerm)
        }).slice(0,10)
        setDropdown(filter)
    }, [uni])


    const handleSubmit = async e => {
        e.preventDefault()
        searchStudent()
        setDropdown([])
    }
    
    const searchStudent = async () => {
        let url = "/api/students?search="+uni
        let result = await fetch(url)
        result = await result.json()
        result = result.map((elem, index) => {
            let photo = elem.profile_photo.filter((p) => p.active)
            console.log(photo)
            if (photo) {
                elem.url = `${process.env.S3_BUCKET_LINK}${photo[0].key}`
            }
            delete elem.profile_photo
            return elem
        })
        let r = {
            query: uni,
            data: result
        }
        setResult(r)
    }

    return (
        <div className="search-container">
            <form onSubmit={handleSubmit} style={{width: '100%'}}className="d-flex flex-row mt-md-5">
                <input 
                    autoFocus
                    onBlur={()=>setDropdown([])}
                    className="input searchbar"
                    type="text"
                    style={{width:'inherit'}}
                    placeholder="Search who you want to scramble by uni"
                    onChange={(e)=>setUni(e.target.value)}
                    value={uni}> 
                    </input>
                <button type="submit" className="input search-btn justify-content-center align-items-center"><FontAwesomeIcon icon={faSearch} /></button>
            </form>
            <div style={{width: 'inherit', position: 'relative'}}>
                <div className="cont" style={{position: 'absolute', width: '100%', top: '0'}}>
                    {
                        dropdownOptions.map((item, index) => (
                            <div className='dropdown-item'
                                onMouseDown={() => setUni(item)}
                                key={index}>
                                {item}
                            </div>
                        ))
                    }
                </div>
            </div>
            <style jsx>{`
                    form {
                        height: 50px;
                        flex-wrap: nowrap;
                    }

                    .dropdown-item {
                        cursor: pointer;
                        height: 40px;
                        width: 100%;
                        align-items: center;
                        display: flex;
                        background-color: #f6edee;
                        padding-left: 20px;
                        color: rgb(118, 118, 118);
                    }

                    .dropdown-item:hover {
                        background-color: #e38eaf;
                        color: white;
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
        </div>
    )
}

export default Searchbar
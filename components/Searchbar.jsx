
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSearch } from "@fortawesome/free-solid-svg-icons"
import { useState, useEffect, useRef } from "react"

const Searchbar = props => {
    const {setResult, setPage, getPage} = props
    const [uni, setUni] = useState('')
    const [dropdownOptions, setDropdown] = useState([])
    const searchbarRef = useRef()

    useEffect(() => {
        async function searchStudents() {
            let url = "/api/unis?search="+uni
            let result = await fetch(url)
            result = await result.json()
            result = result.slice(0,10)
            setDropdown(result)
        }

        if(searchbarRef.current == document.activeElement) {
            searchStudents()
        }

    }, [uni])


    const handleSubmit = async e => {
        e.preventDefault()
        searchStudent()
        setDropdown([])
    }
    
    const searchStudent = async () => { 
        setPage(1)
        let url = `/api/students?search=${uni}&page=${getPage()}`
        let result = await fetch(url)
        result = await result.json()
        let r = {
            query: uni,
            data: result
        }
        setResult(r)
    }

    const searchFromClick = async (uni) => { 
        setPage(1)
        let url = `/api/students?search=${uni}&page=${getPage()}`
        let result = await fetch(url)
        result = await result.json()
        let r = {
            query: uni,
            data: result
        }
        setResult(r)
        setDropdown([])
    }

    return (
        <div className="search-container">
            <form onSubmit={handleSubmit} style={{width: '100%'}}className="d-flex flex-row mt-md-5">
                <input 
                    ref={searchbarRef}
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
                <div className="cont" style={{position: 'absolute', width: '100%', top: '0', zIndex:'2'}}>
                    {
                        dropdownOptions.map((item, index) => (
                            <div className='dropdown-item'
                                onMouseDown={async () => searchFromClick(item)}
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
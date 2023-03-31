import  {useState}  from "react"
import { useSession } from 'next-auth/react'

const StudentResult = ({student}) => {
    const {data: session } = useSession()
    const [isMatched, setMatch] = useState(false)

    const handleMatch = e => {
        if(isMatched) {
            setMatch(false)
        } else {
            setMatch(true)
        }
    }

    const save = async e => {
        let data = {
            matcher: session.user.id,
            matchee: student['id']
        }
        if(isMatched) {
            let url='/api/unmatch'
            let result = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
        } else {
            let data = {
                matcher: session.user.id,
                matchee: student['id']
            }
            console.log(data)
            let url = "/api/match"
            let result = await fetch(url, {
                method: 'POST', 
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            console.log(result)
        }
    }

    return (
        <div>
            <span>{student["uni"]}</span>
            <button onClick={handleMatch}>{isMatched ? 'UnScramble :(' : 'Scramble!'}</button>
            <button onClick={save}>Save</button>
        </div>
        
    )


}

export default StudentResult
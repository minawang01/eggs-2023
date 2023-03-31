import  {useState}  from "react"

const StudentResult = ({student}) => {
    const [isMatched, setMatch] = useState(false)

    const handleMatch = async e => {
        if(isMatched) {
            setMatch(false)
        } else {
            setMatch(true)
        }
        
    }

    return (
        <div>
            <span>{student["uni"]}</span>
            <button onClick={handleMatch}>{isMatched ? 'UnScramble :(' : 'Scramble!'}</button>
        </div>
        
    )


}

export default StudentResult
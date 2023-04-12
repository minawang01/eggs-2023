import { onboardingExplanation } from "../lib/constants"
import Layout from '../components/Layout'
import { useSession } from "next-auth/react"
import Router from "next/router"

const Explanation = () => {
    const {data:session} = useSession()

    return (
        <Layout>
            <div className="page d-flex justify-content-center align-items-center">
                <h3 className="title">Welcome<span> {session?.user.uni}</span>!</h3>
                <div className="subtitle">We're so happy you've joined the scramble :)</div>
                {onboardingExplanation.map((element, index) => {
                    return (
                        <div key={index} className="explanation">{index+1}. {element}</div>
                    )
                })}
                <button onClick={() => {session?.user ? Router.push('/') : Router.push('/auth/signin')}}className="button scramble-btn">Start Scrambling!</button>
            </div>
        <style jsx>{`
            div {
                font-size: 24px;
                color: var(--accent-color-pink)
            }
            
            .page {
                width: 85vw;
            }

            .title {
                margin-bottom: 40px;
                font-size: 2em;
            }
            .subtitle {
                margin-bottom: 40px;
            }

            .explanation {
                margin-bottom: 20px;
            }

            .scramble-btn {
                height: 50px;
                padding: 5px 20px;
                margin-bottom: 100px;
                margin-top: 50px;
            }
        `}</style>
        </Layout>
    )

}

export default Explanation
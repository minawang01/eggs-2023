import { profilePillSelectConfig, defaultPhoto, targetDate } from "../lib/constants"
import Layout from '../components/Layout'
import prisma from "../lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "./api/auth/[...nextauth]"
import { useSession } from "next-auth/react"
import ProfileCardComponentMatches from "../components/ProfileCardComponentMatches"
import Router from "next/router"

const List = ( {matches} ) => {
    const {data: session} = useSession()
    
    return (
        <Layout>
            <div className="page">
                <div style={{fontSize: '20px'}} className="header mt-3 align-self-center">
                    Your Matches!
                </div>
                {
                    matches.length > 0 ? (
                        <div className="align-self-center">You matched with <span style={{color: '#e38eaf'}}>{matches.length}</span> {matches.length == 1 ? "person" : "people"}</div>
                    ) : <></>
                }
                <div 
                    style={{marginBottom:'100px'}} 
                    className="profile-container d-flex flex-wrap col-12 col-md-8 col-sm-10  justify-content-center align-self-center">
                    {
                        matches.length > 0 ? matches.map((s, index) => {
                            return (
                                <ProfileCardComponentMatches
                                    url={s.url ? s.url : defaultPhoto}
                                    matched={s.matched}
                                    notify={s.send_anyways} key={index} student={s.profile}
                                    handleClick={()=> Router.push('/profile/'+s.profile.uni)}/>
                            )
                            
                          }) : <div>{session ? "Unfortunately, you have no matches :(" : "You are not logged. Log in to view your matches!"}</div>
                    }
                </div>
            </div>     
            <style jsx>{`
                .page {
                    width: 85vw;
                }
                .profile-container {
                    margin-top: 40px;
                }
            `}</style>       
        </Layout>
    )

}


export const getServerSideProps = async (context) => {

    const session = await getServerSession(context.req, context.res, authOptions)
    let scrambles = []
    let matches = []

    if (session) {
        scrambles = await prisma.user.findUnique({
            where: {
                uni: session.user.uni
            },
            select: {
                matchee: {
                    where: {
                        end_date: null,
                    },
                    select: {
                        matcherUni: true,
                        send_anyways: true,
                        created_date: true,
                    }
                },
                matcher: {
                    where: {
                        end_date: null,
                    },
                    select: {
                        matcheeUni: true,
                        created_date: true,
                    }
                }
            }
        })

        let userMatched = new Set(scrambles.matcher.map((match,i) => {return match.matcheeUni}))

        matches = scrambles.matchee.filter((match, i) => {
            return (match.send_anyways || userMatched.has(match.matcherUni)) && new Date(match.created_date) <= targetDate
        }).map(m => {return { uni: m.matcherUni, send_anyways: m.send_anyways, matched: userMatched.has(m.matcherUni)}})

        for(let i in matches) {
            let m = matches[i]
            let profile = await prisma.user.findUnique({
                where: {
                    uni: m.uni,
                },
                select: profilePillSelectConfig
            })
            m.url = ''
            if(profile.photo) {
                m.url = `${process.env.S3_BUCKET_LINK}${profile.photo}`
            }
            delete profile.photo
            m.profile = profile 
        }
    }
  
    return { 
      props: 
        { matches: matches, } 
    }
  }

export default List
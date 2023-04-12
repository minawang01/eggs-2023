import Layout from "../components/Layout"
import ProfileCardComponent from "../components/ProfileCardComponent"
import Router from "next/router"
import { defaultPhoto, profilePillSelectConfig } from "../lib/constants"
import { getServerSession } from "next-auth"
import { authOptions } from "./api/auth/[...nextauth]"
import prisma from "../lib/prisma"
import { useSession } from "next-auth/react"


const List = ({scrambles}) => {
    const {data: session} = useSession()

    return (
        <Layout>
            <div className="page">
                <div style={{fontSize: '20px'}} className="header mt-3 align-self-center">
                    Your List of Scrambles!
                </div>
                {
                    scrambles.length > 0 ? (
                        <div className="align-self-center">You are currently scrambling <span style={{color: '#e38eaf'}}>{scrambles.length}</span> {scrambles.length == 1 ? "person" : "people"}</div>
                    ) : <></>
                }
                <div 
                    style={{marginBottom:'100px'}} 
                    className="profile-container d-flex flex-wrap col-12 col-md-8 col-sm-10  justify-content-center align-self-center">
                    {
                        scrambles.length > 0 ? scrambles.map((s, index) => {
                            return (
                                <ProfileCardComponent
                                    url={s.url ? s.url : defaultPhoto}
                                    scramble={true}
                                    notify={s.send_anyways} key={index} student={s.profile}
                                    handleClick={()=> Router.push('/profile/'+s.profile.uni)}/>
                            )
                            
                          }) : <div>{session ? "You have no people you are scrambling yet" : "You are not logged in. Log in to start scrambling!"}</div>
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

    if (session) {
        scrambles = await prisma.matches.findMany({
        where: {
            matcherUni: session.user.uni,
            end_date: null 
        },
        })

        for (let s in scrambles) {
            let uni = scrambles[s].matcheeUni
            let prof = await prisma.user.findUnique( {
                where: {
                    uni: uni
                },
                select: profilePillSelectConfig
            })
            scrambles[s].url = ''

            if(prof.profile_photo.length > 0) {
                let photo = prof.profile_photo.filter((photo) => photo.active)
                if (photo.length > 0) {
                    scrambles[s].url = `${process.env.S3_BUCKET_LINK}${photo[0].key}`
                }
            }

            delete prof.profile_photo
            delete scrambles[s].created_date
            scrambles[s].profile = prof
        }
    }
  
    return { 
      props: 
        { scrambles: scrambles, } 
    }
  }
  
export default List
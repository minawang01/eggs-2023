import Layout from "../components/Layout"
import ProfileCardComponent from "../components/ProfileCardComponent"
import Router from "next/router"
import { profilePillSelectConfig } from "../lib/constants"
import { unstable_getServerSession } from "next-auth"
import { makeGetFileParams, s3 } from "./api/s3"
import { authOptions } from "./api/auth/[...nextauth]"
import prisma from "../lib/prisma"


const List = ({scrambles}) => {
    return (
        <Layout>
            <div className="page">
                <div style={{fontSize: '20px'}} className="header mt-3 align-self-center">
                    Your List of Scrambles!
                </div>
                <div 
                    style={{marginBottom:'100px'}} 
                    className="profile-container d-flex flex-wrap col-12 col-md-8 col-sm-10  justify-content-center align-self-center">
                    {
                        scrambles.length > 0 ? scrambles.map((s, index) => {
                            return (
                                <ProfileCardComponent
                                    url={s.url}
                                    scramble={true}
                                    notify={s.send_anyways} key={index} student={s.profile}
                                    handleClick={()=> Router.push('/profile/'+s.profile.uni)}/>
                            )
                            
                          }) : <div>You have no people you are scrambling yet</div>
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

    const session = await unstable_getServerSession(context.req, context.res, authOptions)
  
    let scrambles = await prisma.matches.findMany({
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
        let photo = prof.profile_photo.filter((photo) => photo.active)[0]
        if (photo) {
            const params = makeGetFileParams(photo?.key)
            scrambles[s].url = s3.getSignedUrl('getObject', params)
        }
        delete prof.profile_photo
        delete scrambles[s].created_date
        scrambles[s].profile = prof
    }
  
    return { 
      props: 
        { scrambles: scrambles, } 
    }
  }
  
export default List
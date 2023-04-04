import Layout from '../../components/Layout'
import Router from 'next/router'
import { makeSerializable } from '../../lib/util'
import prisma from '../../lib/prisma';

const Profile = (props) => {
  console.log(props)
  return (
    <Layout>
      
    </Layout>
  )
}

export const getServerSideProps = async (context) => {
  const id = Array.isArray(context.params.id) ? context.params.id[0] : context.params.id
  const profile = await prisma.user.findUnique({
    where: { uni: id }
  })

  return { props: { ...makeSerializable(profile) } }
}

export default Profile

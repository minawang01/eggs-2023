import { SessionProvider } from "next-auth/react"
import 'bootstrap/dist/css/bootstrap.css'
import './styles/global.css'
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
config.autoAddCss = false
import { useEffect } from "react"

export default function App({
    Component,
    pageProps: { session, ...pageProps},
}) {

    useEffect(()=>{
        import("bootstrap/dist/js/bootstrap");
    },[])

    return (
        <SessionProvider session={session}>
            <Component {...pageProps}/>
        </SessionProvider>

    )
}
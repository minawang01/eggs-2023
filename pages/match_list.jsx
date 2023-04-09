import { noMatchesExplanation } from "../lib/constants"
import Layout from '../components/Layout'

const List = props => {

    return (
        <Layout>
            <div className="page px-5 d-flex justify-content-center align-items-center">
                {noMatchesExplanation}
            </div>
        <style jsx>{`
            div {
                font-size: 24px;
                color: var(--accent-color-pink)
            }
        `}</style>
        </Layout>
    )

}

export default List
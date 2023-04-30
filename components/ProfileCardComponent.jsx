import { defaultPhoto } from "../lib/constants"

const ProfileCardComponent = ({student, scramble, notify, matched, handleClick, url}) => {
    return (
        <div onClick={handleClick} style={{minHeight: '270px', borderWidth: '1px solid', margin: '20px', backgroundColor: 'var(--base-color-pink)'}} className="card col-lg-3 col-md-5 col-7">
            <img src={url ? url : defaultPhoto} style={{aspectRatio:'2/1', height: '200px', objectFit: 'cover'}}></img>
            <div className="info d-flex flex-column justify-content-start p-3" style={{backgroundColor: 'var(--base-color-pink)'}}>
                <div style={{fontSize: '16px', color: 'rgb(118, 118, 118)'}} className="d-flex flex-row flex-wrap">
                    {
                        scramble && !matched ? <span>#scrambled</span> : <></>
                    }
                    {
                        notify && !matched ? <span>#will notify</span> : <></>
                    }
                    {
                        matched ? <span>#matched!</span> : <></>
                    }
                </div>
                <div>
                    <strong>{student?.uni}</strong>
                </div>
                <div style={{fontSize: '15px'}}>
                    <span style={{textTransform: 'capitalize'}}>{student?.major ? `${student?.major}, ` : null}</span><span>{student?.school}</span>
                </div>
                
            </div>

        </div>

    )
    
}

export default ProfileCardComponent
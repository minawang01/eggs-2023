import {useCountdown} from '../lib/useCountdown';
import { DEMO } from '../lib/demo';
import styles from '../pages/styles/countdown.module.css'


const Countdown = () => {

    const [days, hours, minutes, seconds] = useCountdown() 
    if (DEMO) return null

    return (
        <div className={["d-flex flex-row", styles.countdown].join(' ')}>
            <div className={styles.timebox}>
                <span>{days}</span>
                <span>D</span>
            </div>
            <div className={styles.timebox}>
                <span>{hours}</span>
                <span>H</span>
            </div>
            <div className={styles.timebox}>
                <span>{minutes}</span>
                <span>M</span>
            </div>
            <div className={styles.timebox}>
                <span>{seconds}</span>
                <span>S</span>
            </div>
        </div>
    )
}

export default Countdown
import {useCountdown} from '../lib/useCountdown';
import styles from '../pages/styles/countdown.module.css'


const Countdown = () => {

    const [days, hours, minutes, seconds] = useCountdown()

    return (
        <div className={["d-flex flex-row", styles.countdown].join(' ')}>
            <div className={styles.timebox}>
                <span>{days}</span>
                <span>Days</span>
            </div>
            <div className={styles.timebox}>
                <span>{hours}</span>
                <span>Hours</span>
            </div>
            <div className={styles.timebox}>
                <span>{minutes}</span>
                <span>Mins</span>
            </div>
            <div className={styles.timebox}>
                <span>{seconds}</span>
                <span>Seconds</span>
            </div>
        </div>
    )
}

export default Countdown


const InfoComponent = ({label, value}) => {
    return (
        <div className="d-flex flex-row info-container">
            <div className="label">
                {label}
            </div>
            <div className="value">
                {value}
            </div>
            <style jsx>{`
                .info-container {
                    font-family: var(--main-font);
                    margin-bottom: 20px;
                }

                .label {
                    width: 100px;
                    padding: 10px;

                }
                .value {
                    border: 0px;
                    background-color: var(--base-color-pink);
                    flex: 1;
                    padding: 10px;
                }
            `}</style>
        </div>
    )

}

export default InfoComponent
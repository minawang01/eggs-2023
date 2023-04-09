

const InfoComponent = ({label, value}) => {
    return (
        <div className="d-flex flex-column info-container">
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
                    min-width: 150px;
                    padding: 10px;
                    font-weight: bold;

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
import Select from 'react-select'
import styles from '../pages/styles/dropdown.module.css'
const SelectComponent = (props) => {
    const { defaultValue, options, handleClick } = props

    const handleSelection = ({value, label}) => {
        handleClick(value)
    }

    return (
        <>
            <Select
                styles={{
                    control: (baseStyles, state) => ({
                    ...baseStyles,
                    height: 50,
                    color: "#767676"
                    }),
                }}
                theme={(theme) => ({
                    ...theme,
                    borderRadius: 0,
                    colors: {
                      ...theme.colors,
                      primary25: "#e38eaf",
                      primary: "#e38eaf",
                      neutral0: "#f6edee"
                    }
                  })}
                defaultValue={defaultValue}
                options={options}
                onChange={handleSelection}
            />
        </>
    )
}

export default SelectComponent
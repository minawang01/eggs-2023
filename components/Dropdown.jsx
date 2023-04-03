import { useState } from "react"
import Dropdown from 'react-bootstrap/Dropdown';
import styles from '../pages/styles/dropdown.module.css'


const DropdownComponent = (props) => {
    const {options, title, handleClick} = props
    const [selection, setSelection] = useState(title)

    const handleSelection = (input) => {
        handleClick(input)
        setSelection(input)
    }

    return (
        <Dropdown className={styles.dropdown}>
            <Dropdown.Toggle className={styles.dropdownbtn} variant="success" id="dropdown-basic">
                {selection}
            </Dropdown.Toggle>
            <Dropdown.Menu>
                {
                    options.map((input, index) => {
                        return (
                            <Dropdown.Item key={index} onClick={() => handleSelection(input)}>{input}</Dropdown.Item>
                        )
                    })
                }
            </Dropdown.Menu>
        </Dropdown>
    )
}

export default DropdownComponent
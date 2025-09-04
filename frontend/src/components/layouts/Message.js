import styles from './Message.module.css'
import {useState} from 'react'
function Message(){
    let [type, setType] = useState("")
    return(
        <div className={`${styles.message} ${styles[type]}`}>Minha mensagem</div>
    )
}

export default Message
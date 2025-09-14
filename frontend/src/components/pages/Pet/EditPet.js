import api from '../../../utils/api'

import {useState, useEffect} from 'react'
import styles from './AddPet.module.css'
import PetForm from '../../form/PetForm'


import useFlashMessages from '../../../hooks/useFlashMessage'

function Home(){
    return(
        <section>
            <div className={styles.addpet_header}></div>
            <h1>Editando o pet: 'pet.name'</h1>
            <p>Depois da edição os dados serão atualizados no sistema.</p>
        </section>
    )
}

export default Home
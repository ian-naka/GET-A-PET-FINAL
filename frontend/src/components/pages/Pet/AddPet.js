import styles from './AddPet.module.css';
import api from '../../../utils/api';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 

import useFlashMessage from '../../../hooks/useFlashMessage';
import PetForm from '../../form/PetForm';

function AddPet() {
    const [token] = useState(localStorage.getItem('token') || ''); 
    const { setFlashMessage } = useFlashMessage();
    const navigate = useNavigate(); 

    async function registerPet(pet) {
        let msgType = 'sucess'; 
        let message = '';

        const formData = new FormData();
        for (const key in pet) {
            if (key === 'images') {
                for (let i = 0; i < pet[key].length; i++) {
                    formData.append('images', pet[key][i]);
                }
            } else {
                formData.append(key, pet[key]);
            }
        }

        try {
         
            const response = await api.post('pets/create', formData, {
                headers: {
                    Authorization: `Bearer ${JSON.parse(token)}`,
                         }
            });

            message = response.data.message;
            setFlashMessage(message, msgType);
            navigate('/pets/mypets');

        } catch (error) {
            msgType = 'error';
            message = error.response.data.message;
            setFlashMessage(message, msgType);
            if (msgType !== 'error'){
                navigate('/pets/mypets')
            }
        }
    }

    return (
        <section className={styles.addpet_header}>
            <div>
                <h1>Cadastre um Pet</h1>
                <p>Depois ele ficará disponível para adoção</p>
            </div>
            <PetForm handleSubmit={registerPet} btnText="Cadastrar Pet" />
        </section>
    );
}

export default AddPet;
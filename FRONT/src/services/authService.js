import axios from 'axios'

//Configuracion base de axios para auntenticacion
const API_URL = import.meta.env.VITE_BACKEND_URL + '/auth'
// http://localhost:3001/api/auth/register

//Incluir la cookie en la peticiones
axios.defaults.withCredentials = true

export const getProfileService = async () => {
    try {
        const response = await axios.get(`${API_URL}/profile`)
        return response.data
    } catch (error) {
        console.log(error)
        throw new Error('Error al obtener el perfil')
    }
}

export const loginService = async () => {}

export const registerService = async (
    data,
    reset,
    setRedirect,
    checkSession
) => {
    try {
        const response = await axios.post(`${API_URL}/register`, data, {
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true,
        })
        console.log('Respuesta:', response)

        if (response.status === 201 || response.status === 200) {
            alert('REGISTRO EXITOSO DEL USUARIO')
            //Verificar la sesion real del servidor desoues del registro
            await checkSession()
            reset()
            setRedirect(true)
        }
    } catch (error) {
        alert('Error al registrarse')
    }
}

export const logoutService = async () => {}

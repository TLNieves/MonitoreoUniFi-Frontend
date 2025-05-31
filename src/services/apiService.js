// Función para hacer llamadas autenticadas al API Gateway
export const callApi = async (endpoint, options = {}) => {
    const token = localStorage.getItem('jwtToken');
    
    if (!token) {
        console.log('No hay token de autenticación');
        throw new Error('No hay token de autenticación');
    }

    const defaultOptions = {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        ...options
    };

    const response = await fetch(`${process.env.REACT_APP_API_URL}${endpoint}`, defaultOptions);
    if (!response.ok) {
        console.log('Error en la llamada al API');
        throw new Error('Error en la llamada al API');
    }
    return await response.json();
}; 
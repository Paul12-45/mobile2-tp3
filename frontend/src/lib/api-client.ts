// import { authClient } from "@/lib/auth-client";
import axios from 'axios';
import { Platform } from 'react-native';

let urlBackend = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:8080';
// L'émulateur Android ne peut pas accéder à localhost, il faut utiliser l'adresse IP spéciale définie par
// l'émulateur qui est 10.0.2.2
if (Platform.OS === 'android') {
    urlBackend = urlBackend.replace('localhost', '10.0.2.2');
}

const apiClient = axios.create({
    baseURL: `${urlBackend}/api`,
    // Sur Android et iOS, withCredentials peut interférer avec les cookies de Better-Auth, on gère ça manuellement dans l'intercepteur Axios
    withCredentials: (Platform.OS === 'web') ? true : false,
});

// Intercepteur pour ajouter le token provenant de Better-Auth à chaque requête envoyé au backend.
// apiClient.interceptors.request.use(async (config) => {
//     if (Platform.OS === 'web') return config; // Sur le web, le navigateur gère les cookies automatiquement avec withCredential: true

//     // Sur Android/iOS, on injecte manuellement le cookie d'authentification qui est stocké dans Expo SecureStore
//     // getCookie() est asynchrone : il faut l'attendre, sinon on assigne une Promise au header.
//     const cookies = await authClient.getCookie();

//     if (cookies) {
//         config.headers.Cookie = cookies;
//     }
//     return config;

// });

// Intercepteur pour gérer les erreurs avec messages en français
apiClient.interceptors.response.use(
    (response) => response.data,
    async (error) => {
        const response = error.response;

        // Si le backend a envoyé un message personnalisé
        if (response?.data?.message) {
            throw new Error(response.data.message);
        }
        // Sinon, afficher des messages génériques en français
        else if (response?.status === 401) {
            throw new Error("Vous devez vous connecter pour accéder à cette fonctionnalité. (E401)");
        }
        else if (response?.status === 403) {
            throw new Error("Vous ne disposez pas des droits nécessaires pour réaliser cette action. (E403)");
        }
        else if (response?.status === 400) {
            throw new Error("Veuillez remplir tous les champs du formulaire. (E400)");
        }
        else if (response?.status === 404) {
            throw new Error("La ressource demandée n'existe pas.(E404)");
        }
        else if (response?.status === 429) {
            throw new Error("Protection anti DDoS. Veuillez réessayer plus tard. (E429)");
        }
        else if (response?.status === 500) {
            throw new Error("Une erreur est survenue. Veuillez réessayer ou contactez le support TI. (E500)");
        }

        throw new Error("Une erreur inattendue est survenue.");
    }
);

export default apiClient;

import { CognitoUser, AuthenticationDetails } from 'amazon-cognito-identity-js';
import { userPool } from '../config/cognito-config';

export const login = (username, password) => {
    return new Promise((resolve, reject) => {
        const user = new CognitoUser({
            Username: username,
            Pool: userPool
        });

        const authDetails = new AuthenticationDetails({
            Username: username,
            Password: password
        });

        user.authenticateUser(authDetails, {
            onSuccess: (result) => {
                // El token JWT que necesitarás para API Gateway
                const token = result.getIdToken().getJwtToken();
                resolve(token);
            },
            onFailure: (err) => {
                reject(err);
            }
        });
    });
}; 
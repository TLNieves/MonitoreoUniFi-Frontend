import { CognitoUserPool } from 'amazon-cognito-identity-js';

// Configuración de Amazon Cognito
export const cognitoConfig = {
    UserPoolId: 'us-east-1_s0uzbX6db', // Reemplazar con tu User Pool ID
    ClientId: 'm30rf0gbsiiv7vm2uvag1bp8e',      // Reemplazar con tu App Client ID
    Region: 'us-east-1'
};

// Exportar la configuración del Pool
export const userPool = new CognitoUserPool({
    UserPoolId: cognitoConfig.UserPoolId,
    ClientId: cognitoConfig.ClientId
}); 
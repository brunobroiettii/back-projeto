import { genSaltSync, hash } from "bcrypt";

// Função para gerar um código de verificação
function generateResetCode(): string {
    // Gere um código aleatório com a quantidade de caracteres desejada
    const codeLength = 6; // Defina o comprimento do código de verificação
    const characters = '0123456789';
    let code = '';
    for (let i = 0; i < codeLength; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        code += characters[randomIndex];
    }
    return code;
}

// Função para gerar o hash da senha
async function hashPassword(password: string): Promise<string> {
    const salt = genSaltSync(10);; // Número de rounds de salt para o algoritmo de hash
    const hashedNewPassword = await hash(password, salt);

    console.log(`Hashed password: ${hashedNewPassword}`);
    return hashedNewPassword;
}

export { generateResetCode, hashPassword };
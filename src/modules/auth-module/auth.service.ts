import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/services/prisma.service";
import { UserService } from "../user-module/user/user.service";
import { compareSync } from "bcrypt";
import { User } from "@prisma/client";
import { JwtService } from "@nestjs/jwt";
import { generateResetCode, hashPassword } from "src/utils/passReset";
import { MailerService } from '@nestjs-modules/mailer';
//npm i @nestjs-modules/mailer
import { join } from "path";
import { readHtmlFile } from "src/utils/renderHtml";

@Injectable()
export class AuthService {
    constructor(private readonly model: PrismaService, private readonly userService: UserService, private readonly jwtService: JwtService, private readonly mailerService: MailerService) { }

    async validateUser(email: string, password: string): Promise<User>{
        const user = await this.userService.findByEmail(email);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const passwordValide = compareSync(password, user.password);

        //  const bcrypt = require("bcrypt");

        // const hashPassword = await bcrypt.hash(password, 10);
        // console.log(hashPassword);

        if (!passwordValide) {
            throw new ConflictException('Invalid password');
        }

        return user;
    }

    async login(email: string, password: string): Promise<string> {
        
        const user = await this.validateUser(email, password);

        delete user.password;

        const payload = { user: user}

        const accessToken = await this.jwtService.sign(payload,
            {secret: process.env.JWT_SECRET}
            );
        

        return accessToken;


    }

    // Método para solicitar código de verificação
    async requestResetCode(email: string): Promise<void> {
        const user = await this.userService.findByEmail(email);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const resetCode = generateResetCode(); // Implemente esta função para gerar um código de verificação
        // Armazenar o código de verificação no banco de dados ou em algum cache
        await this.model.resetCode.create({
            data: {
                userId: user.id,
                code: resetCode
            }
        });
        await this.sendVerificationEmail(user.email, resetCode);
        // Envie o código de verificação por e-mail, SMS ou outro método de comunicação
    }

    private async sendVerificationEmail(email: string, code: string): Promise<void> {
        try {
            const codeVerification = code;
            const htmlContent = readHtmlFile(join(__dirname, '../../../src/template/reset-password.html'));
        
            await this.mailerService.sendMail({
              to: email,
              subject: 'Solicitação de redefinição de senha',
              html: htmlContent.replace('{{ codeVerification }}', codeVerification),
            });
        
            console.log(`E-mail enviado para ${email}`);
          } catch (error) {
            console.error(`Erro ao enviar e-mail: ${error.message}`);
            throw error;
          }
    }

    // Método para redefinir a senha usando o código de verificação
    async resetPassword(email: string, code: string, newPassword: string): Promise<void> {
        const user = await this.userService.findByEmail(email);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const resetCode = await this.model.resetCode.findFirst({
            where: {
                userId: user.id,
                code: code
            }
        });

        if (!resetCode) {
            throw new ConflictException('Invalid reset code');
        }

        // Atualize a senha do usuário
         // Implemente esta função para gerar o hash da senha
        await this.userService.updatePassword(user.id, newPassword);

        // Remova o código de verificação do banco de dados ou cache
        await this.model.resetCode.delete({
            where: {
                id: resetCode.id
            }
        });
    }

}
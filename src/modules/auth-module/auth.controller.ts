import { ConflictException, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { ApiBadRequestResponse, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { AuthService } from "./auth.service";



@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Get('v1/auth/')
    @ApiOperation({ summary: 'Get one auth' })
    @ApiResponse({ description: 'The auth has been successfully get auth.', type: String })
    @ApiBadRequestResponse({ description: 'Bad request' })
    @ApiInternalServerErrorResponse({ description: 'Internal server error' })
    async login(
        @Query('email') email: string,
        @Query('password') password: string,    
    ): Promise<string> {
        try {
            return await this.authService.login(email, password);
        } catch (error) {
            console.log(`${error}`);
            throw new ConflictException(`${error}`);
        }
    }
    
    // Rota para solicitar código de verificação para redefinição de senha
    @Post('v1/auth/request-reset-code')
    @ApiOperation({ summary: 'Request password reset code' })
    @ApiResponse({ description: 'Code has been sent successfully', type: String })
    @ApiBadRequestResponse({ description: 'Bad request' })
    @ApiInternalServerErrorResponse({ description: 'Internal server error' })
    async requestResetCode(
        @Query('email') email: string,
    ): Promise<void> {
        try {
            await this.authService.requestResetCode(email);
        } catch (error) {
            console.log(`${error}`);
            throw new ConflictException(`${error}`);
        }
    }

    // Rota para redefinir a senha usando o código de verificação
    @Patch('v1/auth/reset-password')
    @ApiOperation({ summary: 'Reset password' })
    @ApiResponse({ description: 'Password has been reset successfully', type: String })
    @ApiBadRequestResponse({ description: 'Bad request' })
    @ApiInternalServerErrorResponse({ description: 'Internal server error' })
    async resetPassword(
        @Query('email') email: string,
        @Query('code') code: string,
        @Query('newPassword') newPassword: string,
    ): Promise<void> {
        try {
            await this.authService.resetPassword(email, code, newPassword);
        } catch (error) {
            console.log(`${error}`);
            throw new ConflictException(`${error}`);
        }
    }
}
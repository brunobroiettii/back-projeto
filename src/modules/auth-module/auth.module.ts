import { Module } from "@nestjs/common";
import { PrismaService } from "src/services/prisma.service";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { UserService } from "../user-module/user/user.service";
import { JwtService } from "@nestjs/jwt";



@Module({
    imports: [],
    controllers: [AuthController],
    providers: [AuthService, PrismaService, UserService, JwtService]
})
export class AuthModule {}
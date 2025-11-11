import { Module } from "@nestjs/common";
import { PrismaService } from "src/services/prisma.service";
import { JwtService } from "@nestjs/jwt";
import { AnimalService } from "./animal.service";
import { AnimalController } from "./animal.controller";

@Module({
    controllers: [AnimalController],
    providers: [AnimalService, PrismaService, JwtService]
})
export class AnimalModule {}
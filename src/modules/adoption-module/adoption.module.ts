import { Module } from '@nestjs/common';
import { PrismaService } from 'src/services/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { AdoptionService } from './adoption.service';
import { AdoptionController } from './adoption.controller';

@Module({
	controllers: [AdoptionController],
	providers: [AdoptionService, PrismaService, JwtService],
})
export class AdoptionModule {}


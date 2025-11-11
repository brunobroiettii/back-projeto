import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/services/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponse } from './dto/get-user.dto';
import { genSaltSync, hash } from 'bcrypt';
import { UpdateUserDto } from './dto/update-user.dto';
import { typeDocument, User } from '@prisma/client';
import { hashPassword } from 'src/utils/passReset';

@Injectable()
export class UserService {
  constructor(private readonly model: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<UserResponse> {
    try {
      const {
        email,
        name,
        password,
        document,
        phone,
        zipCode,
        country,
        city,
        street,
        number,
        neighborhood,
        complement,
        profileImage,
        typeUser,
        state,
      } = createUserDto;

      const salt = genSaltSync(10);

      const hashedPassword = await hash(password, salt);

      let typeDocumentUser: typeDocument = typeDocument.CNPJ;

      if (document.length === 11) {
        typeDocumentUser = typeDocument.CPF;
      }

      const user = await this.model.user.create({
        data: {
          email: email,
          name: name,
          password: hashedPassword,
          typeDocument: typeDocumentUser,
          document: document,
          phone: phone,
          zipCode: zipCode,
          country: country,
          city: city,
          street: street,
          number: number,
          neighborhood: neighborhood,
          complement: complement,
          profileImage: profileImage,
          typeUser: typeUser,
          state: state,
        },
      });

      const response: UserResponse = {
        id: user.id,
        name: user.name,
        email: user.email,
        state: user.state,
        document: user.document,
        phone: user.phone,
        zipCode: user.zipCode,
        country: user.country,
        city: user.city,
        street: user.street,
        number: user.number,
        neighborhood: user.neighborhood,
        complement: user.complement,
        profileImage: user.profileImage,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

      return response;
    } catch (error) {
      console.log(`CREATE USER ERROR: ${error}`);
      throw new ConflictException(`Error creating user: ${error}`);
    }
  }

  async findOne(id: string): Promise<UserResponse> {
    try {
      const user = await this.model.user.findUnique({
        where: {
          id: id,
        },
        select: {
          id: true,
          name: true,
          email: true,
          active: true,
        },
      });

      const response: UserResponse = {
        id: user.id,
        name: user.name,
        email: user.email,
        active: user.active,
      };

      return response;
    } catch (error) {
      console.log(`FIND USER ERROR: ${error}`);
      throw new NotFoundException(`Error find user: ${error}`);
    }
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<UserResponse> {
    try {
      const { name, password } = updateUserDto;

      const userExists = await this.findOne(id);

      if (!userExists) {
        throw new ConflictException(`User not found`);
      }

      const salt = genSaltSync(10);

      const hashedPassword = await hash(password, salt);

      const user = await this.model.user.update({
        where: {
          id: id,
        },
        data: {
          name: name ? name : userExists.name,
          password: hashedPassword,
        },
      });

      const response: UserResponse = {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

      return response;
    } catch (error) {
      console.log(`UPDATE USER ERROR: ${error}`);
      throw new ConflictException(`Error updating user: ${error}`);
    }
  }

  async findByEmail(email: string): Promise<User> {
    try {
      const user = await this.model.user.findFirst({
        where: {
          email: email,
        },
      });

      return user;
    } catch (error) {
      console.log(`FIND USER ERROR: ${error}`);
      throw new NotFoundException(`Error find user: ${error}`);
    }
  }

  async updatePassword(userId: string, newPassword: string): Promise<void> {
    const user = await this.model.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const hashedPassword = await hashPassword(newPassword);

    await this.model.user.update({
      where: { id: userId },
      data: {
        password: hashedPassword,
      },
    });
  }
}

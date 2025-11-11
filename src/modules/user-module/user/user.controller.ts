import {
  Body,
  ConflictException,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { UserService } from './user.service';
import { UserResponse } from './dto/get-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthUserGuard } from 'src/modules/auth-module/auth-user.guards';

@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('v1/user')
  @UseGuards(AuthUserGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiCreatedResponse({
    description: 'The user has been successfully created.',
    type: UserResponse,
  })
  @ApiBadRequestResponse({ description: 'Bad request' })
  @ApiInternalServerErrorResponse({ description: 'Internal server error' })
  async create(@Body() createUserDto: CreateUserDto): Promise<UserResponse> {
    try {
      return await this.userService.create(createUserDto);
    } catch (error) {
      console.log(`${error}`);
      throw new ConflictException(`${error}`);
    }
  }

  @Get('v1/user/:id')
  @UseGuards(AuthUserGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get one user' })
  @ApiCreatedResponse({
    description: 'The user has been successfully get user.',
    type: UserResponse,
  })
  @ApiBadRequestResponse({ description: 'Bad request' })
  @ApiInternalServerErrorResponse({ description: 'Internal server error' })
  @ApiParam({ name: 'id', type: 'string' })
  async findOne(@Param('id') id: string): Promise<UserResponse> {
    try {
      return await this.userService.findOne(id);
    } catch (error) {
      console.log(`${error}`);
      throw new ConflictException(`${error}`);
    }
  }

  @Patch('v1/user/:id')
  @UseGuards(AuthUserGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a user' })
  @ApiCreatedResponse({
    description: 'The user has been successfully update.',
    type: UserResponse,
  })
  @ApiBadRequestResponse({ description: 'Bad request' })
  @ApiInternalServerErrorResponse({ description: 'Internal server error' })
  @ApiParam({ name: 'id', type: 'string' })
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserResponse> {
    try {
      return await this.userService.update(id, updateUserDto);
    } catch (error) {
      console.log(`${error}`);
      throw new ConflictException(`${error}`);
    }
  }
}

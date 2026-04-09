import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.userModel.findOne({
      email: createUserDto.email.toLowerCase(),
    });

    if (existingUser) {
      throw new ConflictException('Ya existe un usuario con ese correo');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = await this.userModel.create({
      ...createUserDto,
      email: createUserDto.email.toLowerCase(),
      password: hashedPassword,
    });

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user['createdAt'],
    };
  }

  async createSeedUser(data: { name: string; email: string; password: string }) {
    const existingUser = await this.userModel.findOne({
      email: data.email.toLowerCase(),
    });

    if (existingUser) {
      return existingUser;
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    return this.userModel.create({
      name: data.name,
      email: data.email.toLowerCase(),
      password: hashedPassword,
    });
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email: email.toLowerCase() });
  }

  async findOneById(id: string) {
    const user = await this.userModel.findById(id).select('-password');

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return user;
  }
}
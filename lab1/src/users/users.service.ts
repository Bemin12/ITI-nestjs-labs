import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as crypto from 'crypto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: string): User {
    const user = this.users.find((u) => u.id === id);

    if (!user) {
      throw new NotFoundException(`No user found with id ${id}`);
    }

    return user;
  }

  create(createUserDto: CreateUserDto, avatarPath: string): User {
    const { firstName, lastName, age } = createUserDto;
    const user = {
      id: crypto.randomUUID(),
      firstName,
      lastName,
      age,
      avatarPath,
    };

    this.users.push(user);

    return user;
  }

  update(id: string, updateUserDto: UpdateUserDto): User {
    const user = this.findOne(id);
    Object.assign(user, updateUserDto);
    return user;
  }

  remove(id: string) {
    this.findOne(id);
    this.users = this.users.filter((u) => u.id !== id);
  }
}

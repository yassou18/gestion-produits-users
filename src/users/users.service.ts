import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './users.schema';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {
  constructor(
          @InjectModel(User.name) private userModel:
          Model<UserDocument>,
      ){}
      create(data: User){
          return this.userModel.create(data);
      }
  async findOne(id: string): Promise<User | null> {
  return this.userModel.findById(id).exec();}
  



 

  /*findAll() {
    return `This action returns all users`;
  }

  

  update(id: number) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
    */
}

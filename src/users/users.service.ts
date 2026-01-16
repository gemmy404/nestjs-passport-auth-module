import {Injectable} from '@nestjs/common';
import {InjectModel} from "@nestjs/mongoose";
import {User} from "./schemas/users.schema";
import {Model, QueryFilter, UpdateQuery} from "mongoose";

@Injectable()
export class UsersService {

    constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {
    }

    async createUser(doc: Partial<User>) {
        return this.userModel.create(doc);
    }

    async getUser(query: QueryFilter<User>) {
        const user = await this.userModel.findOne(query);
        if (user) {
            return user;
        }
        return null;
    }

    async getUsers() {
        return this.userModel.find({});
    }

    async updateUser(query: QueryFilter<User>, data: UpdateQuery<User>) {
        return this.userModel.findOneAndUpdate(query, data, {new: true});
    }
}

import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Types} from "mongoose";

@Schema({timestamps: true})
export class User {
    _id: Types.ObjectId;

    @Prop({
        required: true,
        unique: true,
    })
    email: string;

    @Prop({
        required: true,
        minlength: [8, 'Password must be at least 8 characters'],
    })
    password: string;

    @Prop({
        type: String || null,
        required: false,
    })
    refreshToken: string | null;
}

export const UserSchema = SchemaFactory.createForClass(User);
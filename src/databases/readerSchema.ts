import * as mongoose from "mongoose";
import { Reader } from "../model/reader.ts";

const readerSchema = new mongoose.Schema<Reader>({
    _id: { type: Number, required: true},
    username: { type: String, required: true },
    email: { type: String, required: true },
    passHash: { type: String, required: true },
    birthDate: { type: String, required: true }
});

export const readerMongooseModel = mongoose.model<Reader>(
    "Reader",
    readerSchema,
    "reader-collection"
);
import {AccountService} from "./AccountService.ts";
import {Reader, UpdateReaderDto} from "../model/reader.ts";
import {readerMongooseModel} from "../databases/readerSchema.ts";


class AccountServiceImplMongo implements AccountService {
    async changePassword(id: number, newPassword: string): Promise<void> {
        const reader = await readerMongooseModel.findById(id).exec();
        if (!reader) {
            throw new Error("Reader not found");
        }
        reader.passHash = newPassword;
        await reader.save();
    }


    async createAccount(reader: Reader): Promise<void> {
        const newReader = new readerMongooseModel(reader);
        await newReader.save();
    }

    async editAccount(id: number, newReaderData: UpdateReaderDto): Promise<Reader> {
        const reader = await readerMongooseModel.findByIdAndUpdate(
            id,
            newReaderData,
            {new: true}
        ).exec();
        if (!reader) {
            throw new Error("Reader not found");
        }
        return reader;
    }


    async getAccount(id: number): Promise<Reader> {
        const reader = await readerMongooseModel.findById(id).exec();
        if (!reader) {
            throw new Error("Reader not found");
        }
        return reader;
    }


    async removeAccount(id: number): Promise<Reader> {
        const reader = await readerMongooseModel.findByIdAndDelete(id).exec();
        if (!reader) {
            throw new Error("Reader not found");
        }
        return reader;
    }

}

export const accountServiceMongo = new AccountServiceImplMongo();
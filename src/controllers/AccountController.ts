import {Request, Response} from "express";
import {Reader, ReaderDto, UpdateReaderDto} from "../model/reader.ts";
import {accountServiceMongo} from "../service/AccountServiceImplMongo.ts";
import {HttpError} from "../errorHandler/HttpError.ts";
import {convertReaderDtoToReader} from "../utils/tools.ts";


class AccountController {

    service = accountServiceMongo;

    createReader = async (req: Request, res: Response) => {
        const body = req.body as ReaderDto;
        const reader: Reader = convertReaderDtoToReader(body)
        await this.service.createAccount(reader);
        res.status(201).send("success");
    };


    getAccountById = async (req: Request, res: Response) => {
        const id = +req.query.id!;
        if (!id) throw new HttpError(400, "No params");
        const reader = await this.service.getAccount(id);
        res.json(reader);
    };



    removeAccount = async (req: Request, res: Response) => {
        const id = +req.query.id!;
        if (!id) throw new HttpError(400, "No params");
        const reader = await this.service.removeAccount(id);
        res.json(reader);
    };



    changePassword = async (req: Request, res: Response) => {
        const { id, newPassword } = req.body;
        if (!id || !newPassword) throw new HttpError(400, "Missing params");
        await this.service.changePassword(id, newPassword);
        res.send("Password updated");
    };



    editAccount = async (req: Request, res: Response) => {
        const id = +req.query.id!;
        const body = req.body as UpdateReaderDto;
        if (!id) throw new HttpError(400, "No params");
        const reader = await this.service.editAccount(id, body);
        res.json(reader);
    };



}


export const accountController = new AccountController();
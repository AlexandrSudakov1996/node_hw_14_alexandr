import Joi from "joi"
import {BookDto} from "../model/book.js";

export const bookJoiSchema = Joi.object<BookDto>({
    title:Joi.string().required(),
    author:Joi.string().required(),
    genre:Joi.string().required(),
    year: Joi.number().min(1900).max(new Date().getFullYear()).required(),
    quantity:Joi.number().positive().max(100)
});

export const readerJoiSchema = Joi.object({
    readerName: Joi.string().required(),
    readerId: Joi.number().positive().min(100000000).max(999999999).required()
})

export const createReaderSchema = Joi.object({
    id: Joi.number().required(),
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    birthDate: Joi.string().isoDate().required()
});

export const updateReaderSchema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    birthDate: Joi.string().isoDate().required()
});

export const changePasswordSchema = Joi.object({
    id: Joi.number().required(),
    newPassword: Joi.string().min(6).required()
});


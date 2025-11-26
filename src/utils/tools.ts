import {Book, BookDto, BookGenres, BookStatus} from "../model/book.js";
import {HttpError} from "../errorHandler/HttpError.js";
import {v4 as uuidv4} from 'uuid';
import {Reader, ReaderDto} from "../model/reader.ts";
import bcrypt from "bcryptjs";


export function getGenre(genre: string) {
    const gen = Object.values(BookGenres).find(v => v === genre)
    if (!gen) throw new HttpError(400, "Wrong genre")
    return gen;
}

export const convertBookDtoToBook = (dto: BookDto): Book => {
    return {
        author: dto.author,
        genre: getGenre(dto.genre),
        // id: Math.trunc(Math.random()*1000 + 1).toString(),
        _id: uuidv4(),
        pickList: [],
        status: BookStatus.IN_STOCK,
        title: dto.title,
        year: dto.year
    }
}

export const convertReaderDtoToReader = (readerDto: ReaderDto) => {
    const salt = bcrypt.genSaltSync(10);


    const reader: Reader = {
        _id: readerDto.id,
        email: readerDto.email,
        username: readerDto.username,
        passHash: bcrypt.hashSync(readerDto.password, salt),
        birthDate: readerDto.birthDate
    }
    return reader
}
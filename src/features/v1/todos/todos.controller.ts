import { ReasonPhrases, StatusCodes } from "http-status-codes";
import type { Prisma } from "@prisma/client";

import { prisma } from "@/config/prisma";
import { deleteFile, uploadFile } from "@/lib/r2Functions";
import { replaceKeyWithSignedUrl } from "@/shared/helpers/signedUrl";
import { todoImageUrlKey } from "@/shared/constants";
import type {
    CreateTodo,
    GetUserTodos,
    UpdateTodo,
    DeleteTodo,
} from "./todos.routes";

export const getUserTodos: GetUserTodos = async (c) => {
    const { id: userId } = c.get("user");
    const { page, limit, search, status } = c.req.valid("query");

    const OR: Prisma.todosWhereInput[] | null = search
        ? [
              { title: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
          ]
        : null;

    const where: Prisma.todosWhereInput = {
        userId,
        ...(OR && { OR }),
        ...(status?.length && { status: { in: status } }),
    };

    const todos = await prisma.todos.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
    });

    await Promise.all(
        todos.map(async (todo) => {
            return replaceKeyWithSignedUrl(todo, "imageUrl");
        }),
    );

    const total = await prisma.todos.count({
        where,
    });

    return c.json(
        {
            message: ReasonPhrases.OK,
            todos,
            info: {
                page,
                limit,
                results: todos.length,
                total,
                nextPage: total > page * limit ? page + 1 : null,
                previousPage: page > 1 ? page - 1 : null,
            },
        },
        StatusCodes.OK,
    );
};

export const createTodo: CreateTodo = async (c) => {
    const { id: userId } = c.get("user");
    const { image, ...data } = c.req.valid("form");

    let imageUrl;

    if (image instanceof File) {
        imageUrl = todoImageUrlKey(userId, image.name);
        await uploadFile(image, imageUrl);
    }

    const todo = await prisma.todos.create({
        data: {
            ...data,
            userId,
            imageUrl,
        },
    });

    await replaceKeyWithSignedUrl(todo, "imageUrl");

    return c.json(
        {
            message: ReasonPhrases.CREATED,
            todo,
        },
        StatusCodes.CREATED,
    );
};

export const updateTodo: UpdateTodo = async (c) => {
    const { id: userId } = c.get("user");
    const { id: todoId } = c.req.valid("param");
    const { image, ...data } = c.req.valid("form");

    let imageUrl;

    if (image instanceof File) {
        imageUrl = todoImageUrlKey(userId, image.name);
        await uploadFile(image, imageUrl);
    }

    const todoExists = await prisma.todos.findUnique({
        where: {
            id: todoId,
            userId,
            isDeleted: false,
        },
    });

    if (!todoExists)
        return c.json(
            { message: ReasonPhrases.NOT_FOUND },
            StatusCodes.NOT_FOUND,
        );

    if (todoExists.imageUrl && image) await deleteFile(todoExists.imageUrl);

    const todo = await prisma.todos.update({
        where: {
            id: todoId,
            userId,
            isDeleted: false,
        },
        data: {
            ...data,
            imageUrl,
        },
    });

    await replaceKeyWithSignedUrl(todo, "imageUrl");

    return c.json(
        {
            message: ReasonPhrases.OK,
            todo,
        },
        StatusCodes.OK,
    );
};

export const deleteTodo: DeleteTodo = async (c) => {
    const { id: userId } = c.get("user");
    const { id: todoId } = c.req.valid("param");

    const todoExists = await prisma.todos.findUnique({
        where: {
            id: todoId,
            userId,
            isDeleted: false,
        },
    });

    if (!todoExists)
        return c.json(
            { message: ReasonPhrases.NOT_FOUND },
            StatusCodes.NOT_FOUND,
        );

    const todo = await prisma.todos.delete({
        where: {
            id: todoId,
            userId,
            isDeleted: false,
        },
    });

    if (todo.imageUrl) await deleteFile(todo.imageUrl);

    return c.json({ message: ReasonPhrases.OK }, StatusCodes.OK);
};

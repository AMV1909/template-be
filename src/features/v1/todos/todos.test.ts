import { describe, it, expect } from "bun:test";
import { todoStatus } from "@prisma/client";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { createTestClient } from "@/config/test";
import { prismaMock } from "@/bun.test.setup";
import { todosRouter } from "./index";
import { paginatedTodosSchema, todoResponseSchema } from "./todos.schema";
import { MOCK_USERS } from "../users/users.mock";
import { MOCK_TODOS } from "./todos.mock";

const app = createTestClient(todosRouter);

describe("Todos", () => {
    describe("Get user todos", () => {
        it("should return 200 with paginated todos", async () => {
            const userTodos = MOCK_TODOS.filter(
                (todo) => todo.userId === MOCK_USERS[0]!.id,
            );

            // Page 1
            const userTodosPage1 = userTodos.slice(0, 10);

            const res = await app.index.$get({
                query: { page: 1, limit: 10 },
            });

            expect(res.status).toBe(StatusCodes.OK);

            const data = await res.json();
            const validated = paginatedTodosSchema.parse(data);

            expect(validated.message).toBe(ReasonPhrases.OK);
            expect(validated.todos.length).toBe(10);
            expect(
                validated.todos.every(
                    (todo) => todo.userId === MOCK_USERS[0]!.id,
                ),
            ).toBe(true);
            expect(
                validated.todos.forEach((todo) => {
                    const userTodosContainsTodo = userTodosPage1.some(
                        (t) => t.id === todo.id,
                    );
                    expect(userTodosContainsTodo).toBe(true);
                }),
            );
            expect(validated.info.page).toBe(1);
            expect(validated.info.limit).toBe(10);
            expect(validated.info.results).toBe(10);
            expect(validated.info.total).toBe(userTodos.length);
            expect(validated.info.nextPage).toBe(2);
            expect(validated.info.previousPage).toBe(null);

            // Page 2
            const userTodosPage2 = userTodos.slice(10, 20);

            const res2 = await app.index.$get({
                query: { page: 2, limit: 10 },
            });

            expect(res2.status).toBe(StatusCodes.OK);

            const data2 = await res2.json();
            const validated2 = paginatedTodosSchema.parse(data2);

            expect(validated2.message).toBe(ReasonPhrases.OK);
            expect(validated2.todos.length).toBe(10);
            expect(
                validated2.todos.every(
                    (todo) => todo.userId === MOCK_USERS[0]!.id,
                ),
            ).toBe(true);
            expect(
                validated2.todos.forEach((todo) => {
                    const userTodosContainsTodo = userTodosPage2.some(
                        (t) => t.id === todo.id,
                    );
                    expect(userTodosContainsTodo).toBe(true);
                }),
            );
            expect(validated2.info.page).toBe(2);
            expect(validated2.info.limit).toBe(10);
            expect(validated2.info.results).toBe(10);
            expect(validated2.info.total).toBe(userTodos.length);
            expect(validated2.info.nextPage).toBe(3);
            expect(validated2.info.previousPage).toBe(1);

            // Page 3: Final page
            const userTodosPage3 = userTodos.slice(20, 25);

            const res3 = await app.index.$get({
                query: { page: 3, limit: 10 },
            });

            expect(res3.status).toBe(StatusCodes.OK);

            const data3 = await res3.json();
            const validated3 = paginatedTodosSchema.parse(data3);

            expect(validated3.message).toBe(ReasonPhrases.OK);
            expect(validated3.todos.length).toBe(5);
            expect(
                validated3.todos.every(
                    (todo) => todo.userId === MOCK_USERS[0]!.id,
                ),
            ).toBe(true);
            expect(
                validated3.todos.forEach((todo) => {
                    const userTodosContainsTodo = userTodosPage3.some(
                        (t) => t.id === todo.id,
                    );
                    expect(userTodosContainsTodo).toBe(true);
                }),
            );
            expect(validated3.info.page).toBe(3);
            expect(validated3.info.limit).toBe(10);
            expect(validated3.info.results).toBe(5);
            expect(validated3.info.total).toBe(userTodos.length);
            expect(validated3.info.nextPage).toBe(null);
            expect(validated3.info.previousPage).toBe(2);
        });

        it("should return 200 with an empty array when no todos exist", async () => {
            await prismaMock.todos.deleteMany();

            const res = await app.index.$get({
                query: { page: 1, limit: 10 },
            });

            expect(res.status).toBe(StatusCodes.OK);

            const data = await res.json();
            const validated = paginatedTodosSchema.parse(data);

            expect(validated.message).toBe(ReasonPhrases.OK);
            expect(validated.todos.length).toBe(0);
            expect(validated.info.page).toBe(1);
            expect(validated.info.limit).toBe(10);
            expect(validated.info.results).toBe(0);
            expect(validated.info.total).toBe(0);
            expect(validated.info.nextPage).toBe(null);
            expect(validated.info.previousPage).toBe(null);
        });

        it("should filter todos by status", async () => {
            const userCompletedTodos = MOCK_TODOS.filter(
                (todo) =>
                    todo.userId === MOCK_USERS[0]!.id &&
                    todo.status === todoStatus.COMPLETED,
            );

            const res = await app.index.$get({
                query: { page: 1, limit: 10, status: [todoStatus.COMPLETED] },
            });

            expect(res.status).toBe(StatusCodes.OK);

            const data = await res.json();
            const validated = paginatedTodosSchema.parse(data);

            expect(validated.message).toBe(ReasonPhrases.OK);
            expect(validated.todos.length).toBe(userCompletedTodos.length);
            expect(
                validated.todos.every(
                    (todo) => todo.status === todoStatus.COMPLETED,
                ),
            ).toBe(true);
            expect(validated.info.results).toBe(userCompletedTodos.length);
            expect(validated.info.total).toBe(userCompletedTodos.length);
        });

        it("should search todos by title or description", async () => {
            const userFoundTodos = MOCK_TODOS.filter(
                (todo) =>
                    todo.userId === MOCK_USERS[0]!.id &&
                    (todo.title.includes("1") ||
                        todo.description?.includes("1")),
            );

            const res = await app.index.$get({
                query: { page: 1, limit: 10, search: "1" },
            });

            expect(res.status).toBe(StatusCodes.OK);

            const data = await res.json();
            const validated = paginatedTodosSchema.parse(data);

            expect(validated.message).toBe(ReasonPhrases.OK);
            expect(validated.todos.length).toBe(userFoundTodos.length);
            expect(
                validated.todos.every(
                    (todo) => todo.userId === MOCK_USERS[0]!.id,
                ),
            ).toBe(true);
            expect(
                validated.todos.every(
                    (todo) =>
                        todo.title.includes("1") ||
                        todo.description?.includes("1"),
                ),
            ).toBe(true);
            expect(validated.info.results).toBe(userFoundTodos.length);
            expect(validated.info.total).toBe(userFoundTodos.length);
        });

        it("should return 400 when schema validation fails", async () => {
            const res = await app.index.$get({
                query: { page: 0, limit: 10 },
            });

            expect(res.status).toBe(StatusCodes.BAD_REQUEST);
        });
    });

    describe("Create todo", () => {
        it("should return 201 with created todo", async () => {
            const res = await app.index.$post({
                form: {
                    title: "New Todo",
                    description: "New Description",
                },
            });

            expect(res.status).toBe(StatusCodes.CREATED);

            const data = await res.json();
            const validated = todoResponseSchema.parse(data);

            expect(validated.todo.title).toBe("New Todo");
            expect(validated.todo.description).toBe("New Description");
            expect(validated.todo.imageUrl).toBeNull();
            expect(validated.todo.userId).toBe(MOCK_USERS[0]!.id);
            expect(validated.todo.status).toBe(todoStatus.TODO);
        });

        it("should create todo with image", async () => {
            const res = await app.index.$post({
                form: {
                    title: "New Todo",
                    description: "New Description",
                    image: new File(["test"], "test.jpg", {
                        type: "image/jpeg",
                    }),
                },
            });

            expect(res.status).toBe(StatusCodes.CREATED);

            const data = await res.json();
            const validated = todoResponseSchema.parse(data);

            expect(validated.todo.title).toBe("New Todo");
            expect(validated.todo.description).toBe("New Description");
            expect(validated.todo.imageUrl).toBeTruthy();
            expect(validated.todo.userId).toBe(MOCK_USERS[0]!.id);
            expect(validated.todo.status).toBe(todoStatus.TODO);
        });

        it("should return 400 when schema validation fails", async () => {
            const res = await app.index.$post({
                form: {
                    title: "",
                },
            });

            expect(res.status).toBe(StatusCodes.BAD_REQUEST);
        });
    });

    describe("Update todo", () => {
        it("should return 200 with updated todo", async () => {
            const res = await app[":id"].$put({
                param: { id: MOCK_TODOS[0]!.id },
                form: {
                    title: "Updated Todo",
                    description: "Updated Description",
                    status: todoStatus.COMPLETED,
                    image: new File(["test"], "updated.jpg", {
                        type: "image/jpeg",
                    }),
                },
            });

            expect(res.status).toBe(StatusCodes.OK);

            const data = await res.json();
            const validated = todoResponseSchema.parse(data);

            expect(validated.todo.title).toBe("Updated Todo");
            expect(validated.todo.description).toBe("Updated Description");
            expect(validated.todo.imageUrl).toBeTruthy();
            expect(validated.todo.status).toBe(todoStatus.COMPLETED);
            expect(validated.todo.id).toBe(MOCK_TODOS[0]!.id);
        });

        it("should return 400 when schema validation fails", async () => {
            const res = await app[":id"].$put({
                param: { id: MOCK_TODOS[0]!.id },
                form: {
                    title: "",
                },
            });

            expect(res.status).toBe(StatusCodes.BAD_REQUEST);
        });

        it("should return 404 when todo not found", async () => {
            const res = await app[":id"].$put({
                param: { id: "non-existent-id" },
                form: {
                    title: "Updated Todo",
                },
            });

            expect(res.status).toBe(StatusCodes.NOT_FOUND);
        });
    });

    describe("Delete todo", () => {
        it("should return 200 when todo is deleted", async () => {
            const res = await app[":id"].$delete({
                param: { id: MOCK_TODOS[0]!.id },
            });

            expect(res.status).toBe(StatusCodes.OK);

            const data = await res.json();

            expect(data.message).toBe(ReasonPhrases.OK);
        });

        it("should return 404 when todo not found", async () => {
            const res = await app[":id"].$delete({
                param: { id: "non-existent-id" },
            });

            expect(res.status).toBe(StatusCodes.NOT_FOUND);
        });
    });
});

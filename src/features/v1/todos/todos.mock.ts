import { todoStatus, type todos } from "@prisma/client";
import { MOCK_USERS } from "../users/users.mock";

export const MOCK_TODOS: todos[] = Array.from({ length: 50 }, (_, index) => ({
    id: `todo-${index + 1}`,
    title: `Todo ${index + 1}`,
    description: `Description ${index + 1}`,
    imageUrl: null,
    status:
        index < 10
            ? todoStatus.COMPLETED
            : index < 20
              ? todoStatus.IN_PROGRESS
              : todoStatus.TODO,
    isDeleted: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: index % 2 === 0 ? MOCK_USERS[0]!.id : MOCK_USERS[1]!.id,
}));

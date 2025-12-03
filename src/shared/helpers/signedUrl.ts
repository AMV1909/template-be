import { getFile } from "@/lib/r2Functions";

export const replaceKeyWithSignedUrl = async <T extends object>(
    obj: T,
    propertyName: keyof T,
): Promise<T> => {
    if (obj[propertyName]) {
        try {
            const { url } = await getFile(obj[propertyName] as string);
            obj[propertyName] = url as T[keyof T];
        } catch (error) {
            console.error(
                `Error retrieving signed url for ${String(propertyName)} from R2:`,
                error,
            );

            throw error;
        }
    }

    return obj;
};

import { customAlphabet } from "nanoid";

export function generateAutoId(params) {
    const nanoid = customAlphabet('0123456789', 9);
    const autoId = nanoid();

    return autoId;
}
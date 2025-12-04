import { customAlphabet } from "nanoid";

export function generateAutoId(params) {
    const nanoid = customAlphabet('0123456789', 9);
    const autoId = nanoid();

    return autoId;
}


export function sortReportsByField(db, fieldName) {
    const copy = [...db];
    
    return copy.sort((a, b) => {a.fieldName.localCompare(b.fieldName)});
}
import { db } from "../db/db";
import { sortReportsByField } from "../utils/reportUtils";

export function saveReport(report) {
    if (isReportExist(report) !== undefined) {
        db.push(report)
    }
}


function isReportExist(report) {
    const exist = db.find(({ id }) => id === report.id)
    return exist
}


function getReports() {
    return sortReportsByField(db, id)
}


function getReportsSortedByField(fieldName) {
    return sortReportsByField(db, fieldName)
}
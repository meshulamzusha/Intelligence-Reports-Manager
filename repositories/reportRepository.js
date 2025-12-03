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


function getReportById(id) {
    return db.find(({ id }) => id === report.id)
}


function deleteReportById(id) {
    db.splice(db.findIndex(report => report.id === id), 1)
}
import { db } from "../db/db.js";
import { sortReportsByField } from "../utils/reportUtils.js";

export function saveReport(report) {
    db.push(report)
}


export function getReports() {
    return sortReportsByField(db, "id")
}


export function getReportsSortedByField(fieldName) {
    return sortReportsByField(db, fieldName)
}


export function getReportById(reportId) {
    return db.find(({ id }) => id === reportId)
}


export function deleteReportById(id) {
    db.splice(db.findIndex(report => report.id === id), 1)
}


export function editReport(id, updates) {
    const report = getReportById(id)

    Object.keys(report).forEach(key => {
        if (Object.hasOwn(updates, key)) {
            report[key] = updates[key]
        }
    })

    const reportIndex = db.findIndex((report => report.id === id))
    db.splice(reportIndex, 1, report)
}
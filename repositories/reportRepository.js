import { db } from "../db/db";
import { sortReportsByField } from "../utils/reportUtils";

export function saveReport(report) {
    db.push(report)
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


function editReport(id, updates) {
    const report = getReportById(id)

    Object.keys(report).forEach(key => {
        if (Object.hasOwn(updates, key)) {
            report[key] = updates[key]
        }
    })

    const reportIndex = db.findIndex((report => report.id === id))
    db.splice(reportIndex, 1, report)
}
import { generateAutoId } from "../utils/reportUtils"
import { db } from "../db/db"
import { getReportById, saveReport, editReport } from "../repositories/reportRepository"

export function PrepareReportForSaving(report) {
    if (report.id === '') {
        report.id = generateAutoId()
    }

    if (report.terroristName === '') {
        report.terroristName = "Muhammad — unknown last name"
    }

    return report
} 


export function validateReport(report) {
    const type = typeof report.id
    const exist = db.find(({ id }) => id === report.id)
    
    if (type !== 'string' && type !== 'number') {
        throw new Error("Not valid ID entered");
    }

    if (exist === undefined) {
        saveReport(report)
    } else {
        throw new Error("A report with the given ID exists.");
    }
}


function getReportByIdService(id) {
    report = db.find(({ id }) => id === report.id)

    if (report === undefined) {
        throw new Error("Report not exist");
    } else {
        return getReportById(id)
    }
}


function editReportService(id, updates) {
    report = db.find(({ id }) => id === report.id);

    if (report === undefined) {
        throw new Error("No report exists with the given ID.");
    } else {
        editReport(id, updates)
    }
}


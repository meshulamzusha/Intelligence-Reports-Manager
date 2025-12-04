import { generateAutoId } from "../utils/reportUtils.js"
import { db } from "../db/db.js"
import { getReportById, saveReport, editReport, deleteReportById } from "../repositories/reportRepository.js"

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
    let isValid = true
    
    if (type !== 'string' && type !== 'number') {
        throw new Error("Not valid ID entered");
        isValid = false
    }

    if (exist !== undefined) {
        throw new Error("A report with the given ID exists.");
        isValid = false
    }

    return isValid
}


export function saveReportService(report) {
    if (validateReport(report)) {
        const reportToSave = PrepareReportForSaving(report);
        saveReport(reportToSave);
    }
}


export function getReportByIdService(reportId) {
    const report = db.find(({ id }) => id === reportId)

    if (report === undefined) {
        throw new Error("Report not exist");
    } else {
        return getReportById(reportId)
    }
}


export function editReportService(id, updates) {
    const report = db.find(({ id }) => id === report.id);

    if (report === undefined) {
        throw new Error("No report exists with the given ID.");
    } else {
        editReport(id, updates)
    }
}


export function deleteReportByIdService(id) {
    const report = db.find(({ id }) => id === report.id);

    if (report === undefined) {
        throw new Error("No report exists with the given ID.");
    } else {
        deleteReportById(id)
    }
}


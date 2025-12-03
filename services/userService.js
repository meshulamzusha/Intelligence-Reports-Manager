import { generateAutoId } from "../utils/reportUtils"
import { db } from "../db/db"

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
    
    if (type !== 'string' && type !== 'number') {
        throw new Error("Not valid ID entered");
    }
}



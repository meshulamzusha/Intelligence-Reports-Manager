import { generateAutoId } from "../utils/reportUtils"

export function PrepareReportForSaving(report) {
    if (report.id === '') {
        report.id = generateAutoId()
    }

    if (report.terroristName === '') {
        report.terroristName = "Muhammad — unknown last name"
    }

    return report
} 



import { showMenu } from "../client/menu.js";
import { choiceUserInput, createReport, reportIdUserInput } from "../client/input.js";
import { 
    saveReportService, 
    getReportByIdService, 
    deleteReportByIdService 
} from "../services/reportService.js";
import { getReports, } from "../repositories/reportRepository.js";

export function run() {
    
    while (true) {
        showMenu();

        const choice = choiceUserInput();

        switch (choice) {
            case "1":
                const report = createReport();
                saveReportService(report);
                break;

            case "2":
                console.log(getReports());
                break;

            case "3":
                const idToSearch = reportIdUserInput();
                console.log(getReportByIdService(idToSearch));
                break;

            case "4":
                const idToDelete = reportIdUserInput()
                deleteReportByIdService(idToDelete)
                
            default:
                break;
        }
        
    }
}
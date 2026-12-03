// Import xlsx plugin
import * as EXCEL from 'xlsx';
import fs from 'fs'

// Define test data structure
interface TestRecords {
    Skill1 : string,
    Skill2 : string
};

// Create method to read excel file 
export function readExcelFile(filePath:string) {
    
    // Read the excel file as binary string
    const file = fs.readFileSync(filePath);
    // Parse into workbook
    const workBook = EXCEL.read(file);
    // Using the workbook getting first sheet
    const sheet = workBook.Sheets[workBook.SheetNames[0]]; //get first sheet from excel file
    // Convert sheet into JSON (raw data)
    const rawData: any[] = EXCEL.utils.sheet_to_json(sheet, {header : 1}); // first row contains the header names
    // Convert raw data into TestRecord type
        //dont want to read the first row as they are headers so start PAST 1 and any column type
    const records: TestRecords[] = rawData.slice(1).map((column: any) => ({
        //specify column contains which header
        Skill1 : column[0],
        Skill2 : column[1]
    }))

    return records
}
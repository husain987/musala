// Google Sheets API Integration
class GoogleSheetsIntegration {
    constructor(sheetId, apiKey) {
        this.sheetId = sheetId;
        this.apiKey = apiKey;
        this.baseUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}`;
    }

    async loadData() {
        try {
            const response = await fetch(`${this.baseUrl}/values/Sheet1?key=${this.apiKey}`);
            const data = await response.json();
            return this.parseSheetData(data.values);
        } catch (error) {
            console.error('Error loading data from Google Sheets:', error);
            throw error;
        }
    }

    async saveData(students) {
        try {
            const values = this.formatDataForSheets(students);
            const response = await fetch(`${this.baseUrl}/values/Sheet1?valueInputOption=RAW&key=${this.apiKey}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    values: values
                })
            });
            return response.ok;
        } catch (error) {
            console.error('Error saving data to Google Sheets:', error);
            throw error;
        }
    }

    parseSheetData(sheetValues) {
        if (!sheetValues || sheetValues.length < 2) return [];
        
        const headers = sheetValues[0];
        return sheetValues.slice(1).map((row, index) => {
            const student = {
                sNo: index + 1
            };
            headers.forEach((header, colIndex) => {
                student[this.camelCase(header)] = row[colIndex] || '';
            });
            return student;
        });
    }

    formatDataForSheets(students) {
        const headers = ['S.No', 'Name', 'Class', 'Ph No', 'Address'];
        const values = [headers];
        
        students.forEach(student => {
            values.push([
                student.sNo,
                student.name,
                student.class,
                student.phNo,
                student.address
            ]);
        });
        
        return values;
    }

    camelCase(str) {
        return str.replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, (match, index) => {
            if (+match === 0) return "";
            return index === 0 ? match.toLowerCase() : match.toUpperCase();
        });
    }
}

// Initialize Google Sheets integration
const sheetsIntegration = new GoogleSheetsIntegration(
    '18H5in5A5id_4f7q2t0U9P0WZkmT3cODHeOc4Kg9ClqE',
    'AIzaSyCJw8aTjer8EzOjJg1EgkXMfSXWMR2YAHo' // Replaced API key
);
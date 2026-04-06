/**
 * DATABASE CONFIGURATION & CRUD OPERATIONS
 */

const DB_ID = ''; // Leave empty for bound script

function getSS() {
  const ss = DB_ID ? SpreadsheetApp.openById(DB_ID) : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("Spreadsheet not found!");
  return ss;
}

/**
 * Robust Day Comparison
 */
function isSameDay(d1, d2) {
  if (!d1 || !d2) return false;
  try {
    const date1 = (d1 instanceof Date) ? d1 : new Date(d1);
    const date2 = (d2 instanceof Date) ? d2 : new Date(d2);
    if (isNaN(date1.getTime()) || isNaN(date2.getTime())) return false;
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
  } catch (e) { return false; }
}

/**
 * Get Today's Attendance using DISPLAY VALUES to avoid 1899-12-30 date error
 */
function getTodayAttendance() {
  try {
    const ss = getSS();
    const sheet = ss.getSheetByName('Attendance_and_Sales');
    if (!sheet) return null;
    
    const range = sheet.getDataRange();
    const values = range.getValues(); // For logic
    const displayValues = range.getDisplayValues(); // For UI
    
    if (values.length < 2) return null;
    
    const headers = values[0].map(h => String(h).trim());
    const dateIdx = headers.indexOf('Date');
    const today = new Date();
    
    for (let i = 1; i < values.length; i++) {
      if (isSameDay(values[i][dateIdx], today)) {
        // Return exactly what is visible in the sheet
        const obj = {};
        headers.forEach((h, j) => {
          obj[h] = displayValues[i][j];
        });
        return obj;
      }
    }
    return null;
  } catch (e) {
    return null;
  }
}

function logAttendance(type, location) {
  try {
    const ss = getSS();
    const tz = ss.getSpreadsheetTimeZone();
    const sheet = ss.getSheetByName('Attendance_and_Sales');
    const nowObj = new Date();
    const nowTime = Utilities.formatDate(nowObj, tz, 'hh:mm:ss a');
    
    const values = sheet.getDataRange().getValues();
    const headers = values[0].map(h => String(h).trim());
    const dateIdx = headers.indexOf('Date');
    const timeOutIdx = headers.indexOf('LOGOUT');
    const locOutIdx = headers.indexOf('LOCATION_OUT');
    
    let rowIndex = -1;
    for (let i = 1; i < values.length; i++) {
      if (isSameDay(values[i][dateIdx], nowObj)) {
        rowIndex = i + 1;
        break;
      }
    }
    
    if (type === 'IN') {
      if (rowIndex === -1) {
        const rowData = headers.map(h => {
          if (h === 'Date') return nowObj;
          if (h === 'Day') return Utilities.formatDate(nowObj, tz, 'EEEE');
          if (h === 'LOG IN') return nowTime;
          if (h === 'LOCATION') return location;
          if (h === 'timein_ID') return "ATT-" + Utilities.formatDate(nowObj, tz, "yyyyMMdd");
          return "";
        });
        sheet.appendRow(rowData);
      }
    } else if (type === 'OUT' && rowIndex !== -1) {
      if (timeOutIdx !== -1) sheet.getRange(rowIndex, timeOutIdx + 1).setValue(nowTime);
      if (locOutIdx !== -1) sheet.getRange(rowIndex, locOutIdx + 1).setValue(location);
    }
    
    SpreadsheetApp.flush();
    return getTodayAttendance();
  } catch (e) {
    return { error: e.message };
  }
}

function getDashboardData() {
  try {
    return {
      area: 'Manila North',
      forecast: 45000,
      priorityDoc: 'Dr. Jose Rizal (Clinic A)',
      userEmail: Session.getActiveUser().getEmail(),
      attendance: getTodayAttendance()
    };
  } catch (e) {
    return { error: e.message };
  }
}

/**
 * CORE UTILS
 */
function getData(sheetName) {
  const sheet = getSS().getSheetByName(sheetName);
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return []; 
  const headers = values[0];
  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((header, i) => { obj[header] = row[i]; });
    return obj;
  });
}

function addRecord(sheetName, dataObj) {
  const sheet = getSS().getSheetByName(sheetName);
  if (!sheet) throw new Error('Sheet not found');
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const newRow = headers.map(header => dataObj[header] !== undefined ? dataObj[header] : '');
  sheet.appendRow(newRow);
  return { success: true };
}

function setupDatabase() {
  const ss = getSS();
  const sheets = [
    { name: 'Master_List_Doctors', headers: ['Doctor_Id', 'Full_Name', 'Address', 'Contact_no', 'Specialization', 'Contact_no2', 'Social_Acc', 'Clinic_Schedule', 'GPS_Location', 'Clinic_Name', 'Dental_Chapter', 'Chapter_Status', 'Other_Chapter'] },
    { name: 'Daily_Call_Report', headers: ['Dcr_Id', 'Doctor_Id', 'Doctors_Name', 'Specialty', 'Signature', 'Product_Samples', 'QTY', 'Date', 'Time_Stamp', 'GPS_Location', 'Status', 'Device_Id', 'Entry_Id', 'Visit_type'] },
    { name: 'WER', headers: ['Wer_Id', 'Date', 'Doctor_Id', 'Dcr_Id', 'To_Location', 'From_Location', 'GPS_From', 'GPS_To', 'Distance_KM', 'Mode_Of_Transpo', 'Amount', 'System_Price'] },
    { name: 'Mode_Of_Transpo', headers: ['Transpo_Id', 'Vehicle_Type', 'Minimum_Fare', 'Price_Per_KM', 'Min_Distance_KM'] },
    { name: 'Attendance_and_Sales', headers: ['Date', 'Day', 'LOG IN', 'LOCATION', 'LOGOUT', 'LOCATION_OUT', 'CALLS', 'DMP', 'MEDICAL', 'COLLECTION', 'timein_ID'] }
  ];
  
  sheets.forEach(s => {
    let sheet = ss.getSheetByName(s.name);
    if (!sheet) {
      sheet = ss.insertSheet(s.name);
      sheet.getRange(1, 1, 1, s.headers.length).setValues([s.headers]).setFontWeight('bold');
    } else {
      const existingHeaders = sheet.getRange(1, 1, 1, Math.max(1, sheet.getLastColumn())).getValues()[0];
      const missingHeaders = s.headers.filter(h => existingHeaders.indexOf(h) === -1);
      if (missingHeaders.length > 0) {
        sheet.getRange(1, sheet.getLastColumn() + 1, 1, missingHeaders.length).setValues([missingHeaders]).setFontWeight('bold');
      }
    }
  });
  return "OK";
}

function getLastVisitDetails() {
  const dcrData = getData('Daily_Call_Report');
  if (dcrData.length === 0) return null;
  const latest = dcrData.sort((a, b) => new Date(b.Time_Stamp) - new Date(a.Time_Stamp))[0];
  const doctor = getData('Master_List_Doctors').find(d => d.Doctor_Id === latest.Doctor_Id);
  return { Doctor_Id: latest.Doctor_Id, Clinic_Name: doctor ? doctor.Clinic_Name : 'Unknown', Full_Name: doctor ? doctor.Full_Name : 'Unknown', GPS_Location: latest.GPS_Location };
}

function getTranspoRates() { return getData('Mode_Of_Transpo'); }

function processDcrAndWer(dcrData, werEntries) {
  if (dcrData.Dcr_Id === 'AUTO') {
    dcrData.Dcr_Id = getNextId('Daily_Call_Report', 'DCR');
  }
  addRecord('Daily_Call_Report', dcrData);
  if (Array.isArray(werEntries)) {
    werEntries.forEach(wer => {
      wer.Dcr_Id = dcrData.Dcr_Id;
      if (wer.Amount > 0) addRecord('WER', wer);
    });
  }
  return { success: true };
}

function saveDoctor(doctorData) {
  if (!doctorData.Doctor_Id) {
    doctorData.Doctor_Id = getNextId('Master_List_Doctors', 'DOC');
  }
  addRecord('Master_List_Doctors', doctorData);
  return doctorData;
}

function getNextId(sheetName, prefix) {
  const sheet = getSS().getSheetByName(sheetName);
  if (!sheet) return prefix + "-001";
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return prefix + "-001";
  const lastId = sheet.getRange(lastRow, 1).getValue();
  if (!lastId) return prefix + "-001";
  const num = parseInt(lastId.split('-')[1]) || 0;
  return prefix + "-" + String(num + 1).padStart(3, '0');
}

function getTranspoHistory(docId) {
  try {
    const werData = getData('WER');
    // Filter by doctor and return latest visit's legs
    const docWer = werData.filter(w => w.Doctor_Id === docId);
    if (docWer.length === 0) return [];
    
    // Sort by Date (newest first)
    docWer.sort((a, b) => new Date(b.Date) - new Date(a.Date));
    
    // Get the latest visit ID
    const latestVisitId = docWer[0].Dcr_Id;
    
    // Return all legs for that visit
    return docWer.filter(w => w.Dcr_Id === latestVisitId);
  } catch (e) {
    return [];
  }
}

function getVisitCountThisMonth(docId) {
  try {
    const dcrData = getData('Daily_Call_Report');
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const count = dcrData.filter(d => {
      if (d.Doctor_Id !== docId) return false;
      const visitDate = new Date(d.Date);
      return visitDate.getMonth() === currentMonth && visitDate.getFullYear() === currentYear;
    }).length;
    
    return count;
  } catch (e) {
    return 0;
  }
}

/**
 * ============================================================================
 * SECTION 1: CORE DATABASE CONFIGURATION & UTILITIES
 * Ang mga functions dito ay ang "foundation" ng database. Ginagamit ito ng 
 * lahat ng modules para sa pagbabasa at pagsusulat sa Google Sheets.
 * ============================================================================
 */

const DB_ID = ''; // Iwanang bakante kung ang script ay "bound" sa spreadsheet.

/**
 * Nagbabalik ng Active Spreadsheet object.
 */
function getSS() {
  return DB_ID ? SpreadsheetApp.openById(DB_ID) : SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * Kinukuha ang lahat ng data sa isang sheet at ginagawang JSON objects.
 * Ginagamit ang unang row bilang "keys" o headers.
 */
function getData(sheetName) {
  const sheet = getSS().getSheetByName(sheetName);
  if (!sheet) return [];
  
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return []; 
  
  const headers = values[0];
  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((header, i) => {
      obj[header] = row[i];
    });
    return obj;
  });
}

/**
 * Nagdadagdag ng bagong record sa dulo ng sheet base sa headers nito.
 */
function addRecord(sheetName, dataObj) {
  const sheet = getSS().getSheetByName(sheetName);
  if (!sheet) throw new Error('Sheet not found: ' + sheetName);
  
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const newRow = headers.map(header => dataObj[header] || '');
  
  sheet.appendRow(newRow);
  return { success: true, message: 'Saved to ' + sheetName };
}

/**
 * Nag-ge-generate ng susunod na Unique ID (halimbawa: DOC-001, DCR-005).
 */
function getNextId(sheetName, prefix) {
  const data = getData(sheetName);
  const count = data.length + 1;
  return prefix + '-' + count.toString().padStart(3, '0');
}


/**
 * ============================================================================
 * SECTION 2: DCR MODULE BACKEND (STABLE UPDATE: f68b8e4)
 * Lahat ng functions para sa Daily Call Report at Doctors Master List.
 * HUWAG GAGALAWIN ANG MGA ITO KUNG HINDI DCR ANG INAAYOS.
 * ============================================================================
 */

/**
 * Sine-save ang bagong Dentist sa Master_List_Doctors o ina-update ang existing.
 */
function saveDoctor(doctorData) {
  const ss = getSS();
  const sheet = ss.getSheetByName('Master_List_Doctors');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idIdx = headers.indexOf('Doctor_Id');

  // Kung walang Doctor_Id, gumawa ng bago at i-append
  if (!doctorData.Doctor_Id) {
    doctorData.Doctor_Id = getNextId('Master_List_Doctors', 'DOC');
    addRecord('Master_List_Doctors', doctorData);
    return doctorData;
  }

  // Kung may Doctor_Id, hanapin ang row at i-update
  for (let i = 1; i < data.length; i++) {
    if (data[i][idIdx] === doctorData.Doctor_Id) {
      const rowRange = sheet.getRange(i + 1, 1, 1, headers.length);
      const updatedRow = headers.map(header => doctorData[header] !== undefined ? doctorData[header] : data[i][headers.indexOf(header)]);
      rowRange.setValues([updatedRow]);
      return doctorData;
    }
  }

  // Fallback: kung may ID pero hindi nahanap, i-append pa rin
  addRecord('Master_List_Doctors', doctorData);
  return doctorData;
}

/**
 * Ina-update ang GPS coordinates ng isang Dentist sa Master List.
 */
function updateDoctorGPS(docId, newGps) {
  const ss = getSS();
  const sheet = ss.getSheetByName('Master_List_Doctors');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const gpsIdx = headers.indexOf('GPS_Location');
  const idIdx = headers.indexOf('Doctor_Id');

  for (let i = 1; i < data.length; i++) {
    if (data[i][idIdx] === docId) {
      sheet.getRange(i + 1, gpsIdx + 1).setValue(newGps);
      break;
    }
  }
}

/**
 * Main function para i-save ang DCR report at ang Transport (WER) entries nito.
 */
function processDcrAndWer(dcrData, werEntries) {
  if (dcrData.Dcr_Id === 'AUTO') {
    dcrData.Dcr_Id = getNextId('Daily_Call_Report', 'DCR');
  }
  
  addRecord('Daily_Call_Report', dcrData);
  
  if (dcrData.GPS_Location && dcrData.GPS_Location !== 'Pending...') {
    updateDoctorGPS(dcrData.Doctor_Id, dcrData.GPS_Location);
  }

  if (Array.isArray(werEntries)) {
    werEntries.forEach(wer => {
      wer.Dcr_Id = dcrData.Dcr_Id;
      if (wer.Amount > 0) addRecord('WER', wer);
    });
  }
  
  return { success: true };
}

/**
 * Kinukuha ang huling DCR entry para malaman ang "From Location" ng susunod na trip.
 */
function getLastVisitDetails() {
  const dcrData = getData('Daily_Call_Report');
  if (dcrData.length === 0) return null;
  
  const latest = dcrData.sort((a, b) => new Date(b.Time_Stamp) - new Date(a.Time_Stamp))[0];
  const doctors = getData('Master_List_Doctors');
  const doctor = doctors.find(d => d.Doctor_Id === latest.Doctor_Id);
  
  return {
    Doctor_Id: latest.Doctor_Id,
    Clinic_Name: doctor ? doctor.Clinic_Name : 'Unknown',
    Full_Name: doctor ? doctor.Full_Name : 'Unknown',
    GPS_Location: latest.GPS_Location
  };
}

/**
 * Kinukuha ang transport pattern mula sa huling visit ng isang specific doctor.
 */
function getTranspoHistory(doctorId) {
  const werData = getData('WER');
  const history = werData
    .filter(w => w.Doctor_Id === doctorId)
    .sort((a, b) => new Date(b.Date) - new Date(a.Date));
    
  if (history.length === 0) return null;
  
  const latestDcrId = history[0].Dcr_Id;
  return werData.filter(w => w.Dcr_Id === latestDcrId);
}

/**
 * Listahan ng mga pamasahe at rates para sa auto-calculation.
 */
function getTranspoRates() {
  return getData('Mode_Of_Transpo');
}

/**
 * Binibilang kung ilang beses nang binisita ang dentist sa kasalukuyang buwan (Limit is 4).
 */
function getVisitCountThisMonth(doctorId) {
  const dcrData = getData('Daily_Call_Report');
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const count = dcrData.filter(d => {
    if (d.Doctor_Id !== doctorId) return false;
    const visitDate = new Date(d.Date);
    return visitDate.getMonth() === currentMonth && visitDate.getFullYear() === currentYear;
  }).length;
  
  return count;
}


/**
 * ============================================================================
 * SECTION 3: DASHBOARD & SYSTEM SETUP
 * Mga functions para sa Home Page at initial Database Creation.
 * ============================================================================
 */

/**
 * Kinukuha ang data para sa Home Dashboard (Area, Forecast, Priority Doc).
 */
function getDashboardData() {
  return {
    area: 'Manila North',
    forecast: 45000,
    priorityDoc: 'Dr. Jose Rizal (Clinic A)',
    userEmail: Session.getActiveUser().getEmail()
  };
}

/**
 * SETUP: Ginagamit lang sa simula para i-create ang lahat ng Sheets at Headers.
 */
function setupDatabase() {
  const ss = getSS();
  const sheets = [
    { 
      name: 'Master_List_Doctors', 
      headers: ['Doctor_Id', 'Full_Name', 'Address', 'Contact_no', 'Specialization', 'Contact_no2', 'Social_Acc', 'Clinic_Schedule', 'GPS_Location', 'Clinic_Name', 'Dental_Chapter', 'Chapter_Status', 'Other_Chapter'] 
    },
    { 
      name: 'Daily_Call_Report', 
      headers: ['Dcr_Id', 'Doctor_Id', 'Doctors_Name', 'Specialty', 'Signature', 'Product_Samples', 'QTY', 'Date', 'Time_Stamp', 'GPS_Location', 'Status', 'Device_Id', 'Entry_Id', 'Visit_type'] 
    },
    { 
      name: 'WER', 
      headers: ['Wer_Id', 'Date', 'Doctor_Id', 'Dcr_Id', 'To_Location', 'From_Location', 'GPS_From', 'GPS_To', 'Distance_KM', 'Mode_Of_Transpo', 'Amount', 'System_Price'] 
    },
    { 
      name: 'Mode_Of_Transpo', 
      headers: ['Transpo_Id', 'Vehicle_Type', 'Minimum_Fare', 'Price_Per_KM', 'Min_Distance_KM'] 
    }
  ];
  
  sheets.forEach(s => {
    let sheet = ss.getSheetByName(s.name);
    if (!sheet) {
      sheet = ss.insertSheet(s.name);
      sheet.getRange(1, 1, 1, s.headers.length).setValues([s.headers]).setFontWeight('bold');
      
      if (s.name === 'Mode_Of_Transpo') {
        const initialData = [
          ['TRA-001', 'JEEP (Traditional)', 13, 4, 1.8],
          ['TRA-002', 'JEEP (Modern)', 15, 4, 2.2],
          ['TRA-003', 'BUS (Ordinary)', 13, 5, 2.25],
          ['TRA-004', 'BUS (Aircon)', 15, 5, 2.65],
          ['TRA-005', 'TAXI', 45, 13.50, 0],
          ['TRA-006', 'TRIKE', 20, 2, 1]
        ];
        sheet.getRange(2, 1, initialData.length, 5).setValues(initialData);
      }
    } else {
      const existingHeaders = sheet.getRange(1, 1, 1, Math.max(1, sheet.getLastColumn())).getValues()[0];
      const missingHeaders = s.headers.filter(h => existingHeaders.indexOf(h) === -1);
      if (missingHeaders.length > 0) {
        const nextCol = sheet.getLastColumn() + 1;
        sheet.getRange(1, nextCol, 1, missingHeaders.length).setValues([missingHeaders]).setFontWeight('bold');
      }
    }
  });
  
  return "Database Setup Updated Successfully!";
}

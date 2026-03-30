/**
 * DATABASE CONFIGURATION & CRUD OPERATIONS
 */

const DB_ID = ''; // Leave empty for bound script

function getSS() {
  return DB_ID ? SpreadsheetApp.openById(DB_ID) : SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * Get next unique ID for a sheet (e.g., DOC-001)
 */
function getNextId(sheetName, prefix) {
  const data = getData(sheetName);
  const count = data.length + 1;
  return prefix + '-' + count.toString().padStart(3, '0');
}

/**
 * Save a new doctor to Master_List_Doctors and return the full object
 */
function saveDoctor(doctorData) {
  if (!doctorData.Doctor_Id) {
    doctorData.Doctor_Id = getNextId('Master_List_Doctors', 'DOC');
  }
  addRecord('Master_List_Doctors', doctorData);
  return doctorData; // Return the object with the new ID
}

/**
 * Update Doctor GPS in Master List if empty or changed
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
 * Process DCR and multiple WER (Transport) entries
 */
function processDcrAndWer(dcrData, werEntries) {
  // Generate Dcr_Id if needed
  if (dcrData.Dcr_Id === 'AUTO') {
    dcrData.Dcr_Id = getNextId('Daily_Call_Report', 'DCR');
  }
  
  addRecord('Daily_Call_Report', dcrData);
  
  // Update Master List GPS automatically
  if (dcrData.GPS_Location && dcrData.GPS_Location !== 'Pending...') {
    updateDoctorGPS(dcrData.Doctor_Id, dcrData.GPS_Location);
  }

  // Save all transport segments
  if (Array.isArray(werEntries)) {
    werEntries.forEach(wer => {
      wer.Dcr_Id = dcrData.Dcr_Id; // Link to the newly generated DCR ID
      if (wer.Amount > 0) addRecord('WER', wer);
    });
  }
  
  return { success: true };
}

/**
 * Get Dashboard Stats
 */
function getDashboardData() {
  return {
    area: 'Manila North', // Should ideally come from a user config sheet later
    forecast: 45000,
    priorityDoc: 'Dr. Jose Rizal (Clinic A)',
    userEmail: Session.getActiveUser().getEmail()
  };
}

/**
 * Get all data from a sheet as JSON-like objects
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
 * Add a record to a sheet based on dcr.md headers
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
 * SETUP: Run this once to create necessary sheets based on dcr.md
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
      headers: ['Transpo_Id', 'Vehicle_Type', 'Minimum_Fare'] 
    }
  ];
  
  sheets.forEach(s => {
    let sheet = ss.getSheetByName(s.name);
    if (!sheet) {
      sheet = ss.insertSheet(s.name);
      sheet.getRange(1, 1, 1, s.headers.length).setValues([s.headers]).setFontWeight('bold');
    } else {
      // Check for missing headers and add them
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

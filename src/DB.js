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
      headers: ['Transpo_Id', 'Vehicle_Type', 'Minimum_Fare', 'Price_Per_KM', 'Min_Distance_KM'] 
    }
  ];
  
  sheets.forEach(s => {
    let sheet = ss.getSheetByName(s.name);
    if (!sheet) {
      sheet = ss.insertSheet(s.name);
      sheet.getRange(1, 1, 1, s.headers.length).setValues([s.headers]).setFontWeight('bold');
      
      // Initial Data for Mode_Of_Transpo if newly created
      if (s.name === 'Mode_Of_Transpo') {
        const initialData = [
          ['TRA-001', 'JEEP (Traditional)', 13, 4, 1.8],
          ['TRA-002', 'JEEP (Modern)', 15, 4, 2.2],
          ['TRA-003', 'BUS (Ordinary)', 13, 5, 2.25],
          ['TRA-004', 'BUS (Aircon)', 15, 5, 2.65],
          ['TRA-005', 'TAXI', 45, 13.50, 0], // Adjusted per user description
          ['TRA-006', 'TRIKE', 20, 2, 1]     // Sample for TRIKE
        ];
        sheet.getRange(2, 1, initialData.length, 5).setValues(initialData);
      }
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

/**
 * Get the last DCR entry to determine "From Location"
 */
function getLastVisitDetails() {
  const dcrData = getData('Daily_Call_Report');
  if (dcrData.length === 0) return null;
  
  // Sort by date/timestamp descending to get the absolute latest
  const latest = dcrData.sort((a, b) => new Date(b.Time_Stamp) - new Date(a.Time_Stamp))[0];
  
  // Find the doctor name for the "From Location" text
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
 * Get transport history for a specific doctor to suggest patterns
 */
function getTranspoHistory(doctorId) {
  const werData = getData('WER');
  const history = werData
    .filter(w => w.Doctor_Id === doctorId)
    .sort((a, b) => new Date(b.Date) - new Date(a.Date));
    
  if (history.length === 0) return null;
  
  // Get all entries with the same Dcr_Id as the latest one (multi-leg)
  const latestDcrId = history[0].Dcr_Id;
  return werData.filter(w => w.Dcr_Id === latestDcrId);
}

/**
 * Get transportation rates for price calculation
 */
function getTranspoRates() {
  return getData('Mode_Of_Transpo');
}

/**
 * Get visit count for a doctor in the current month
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

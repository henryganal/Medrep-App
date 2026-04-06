# Doctors Master List Module - Development Plan

## 📊 Database Schema (Google Sheets)
**Sheet Name:** `Master_List_Doctors`

| Column Name | Description |
| :--- | :--- |
| `Doctor_Id` | Unique ID (Format: DOC-0001) |
| `Full_Name` | Pangalan ng Doctor |
| `Address` | Address ng Clinic/Home | Ito na ang magsisilbing area, ang dapat mga laman nito ay San Pedro, Laguna | Binan, Laguna | Sta. Rosa, Laguna | Cabuyao, Laguna | Calamba, Laguna | Los banos, Laguna | bakit ito ang napili natin ilagay? dahil sapat na saakin ang gps_location upang marating ang clinic niya
| `Contact_no` | Primary Contact Number |
| `Specialization` | Specialty (e.g., Dentist, Cardio) |
| `Contact_no2` | Secondary Contact Number |
| `Social_Acc` | FB/Messenger or other social links |
| `Clinic_Schedule` | Days and Hours of Clinic |
| `GPS_Location` | Lat, Long (for maps/DCR) |
| `Clinic_Name` | Pangalan ng Hospital o Clinic |
| `Dental_Chapter` | Chapter affiliation (if applicable) |
| `Chapter_Status` | Membership status |
| `Other_Chapter` | Other affiliations |

---

## 🛠 Features to Implement

### 1. Doctor Directory (List View)
- [ ] **Search Bar:** Mabilisang paghahanap gamit ang Pangalan, Clinic, o Specialization.
- [ ] **List Display:** Card-based layout para sa mobile-friendly na view.
- [ ] **Quick Actions:** Button para tumawag o mag-message agad.

### 2. Registration & Management
- [ ] **Add New Doctor:** Form para sa pag-input ng detalye ng bagong doctor.
- [ ] **Auto ID Generation:** `DOC-XXXX` format.
- [ ] **Edit/Update:** Kakayahang baguhin ang impormasyon ng existing doctor.

### 3. Integration Features
- [ ] **GPS Tagging:** Option na i-capture ang current location para i-update ang `GPS_Location`.
- [ ] **DCR Linking:** Madaling pag-access sa profile ng doctor habang nasa DCR module.

---

## 📝 User Requested Features / Notes
*(Dito mo ilalagay ang mga dagdag mong features o pagbabago)*

1. 
2. 

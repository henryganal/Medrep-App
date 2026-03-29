# Database Schema Reference (SOMS)

Dito nakalista ang mga headers (columns) para sa bawat Google Sheet. Siguraduhin na ang spelling ay eksaktong tumutugma sa Sheets.

## 1. Master_List_Doctors
*Dito kumukuha ang DCR form ng listahan ng mga doctors.*
- **Doctor_Id**: Unique ID (e.g., DOC001)
- **Full_Name**: Name of the doctor (e.g., Dr. Jose Rizal)
- **Address**: Clinic or Home address
- **Contact_no**: Primary phone number
- **Specialization**: Field of expertise
- **Contact_no2**: Secondary phone number
- **Social_Acc**: Social media handle or FB link
- **Clinic_Schedule**: Days and Time of duty
- **GPS_Location**: Fixed clinic coordinates
- **Clinic_Name**: Name of Dental Clinic
- **Dental_Chapter**: Local chapter affiliation
- **Chapter_Status**: Membership status(manual input ito, sample value active,president,inactive)
- **Other_Chapter**: Additional affiliations (kung may ibang chapter siyang sinalihan)

## 2. Daily_Call_Report
*Dito nase-save ang bawat submission ng DCR module (Limit: 4 visits/month).*
- **id**: Unique Entry ID
- **Doctor_Id**: Link to Master_List_Doctors ID
- **Doctors_Name**: Full Name (Auto-match)
- **Specialty**: Field of expertise
- **Signature**: Digital signature capture
- **Product_Samples**: Name of samples given
- **QTY**: Quantity of samples
- **Date**: YYYY-MM-DD
- **Time_Stamp**: Date and time of submission
- **GPS_Location**: Live location during visit
- **Status**: Visit status (e.g., Completed)
- **Device_Id**: Representative's device ID
- **Entry_Id**: System reference number
- **Visit_type**: Dito papasok kung nag promote,Order,Re-order or Deliver

## 3. WER
*Dito nililista ang lahat ng gastos sa biyahe papunta sa bawat doctor.*
- **Wer_Id**: Unique Transpo ID (e.g., TRP001)
- **Date**: YYYY-MM-DD
- **To**: Destination clinic name
- **From**: Starting point (e.g., Last Doctor Location)
- **Mode_Of_Transpo**: Vehicle type link
- **Amount**: Fare price (e.g., 50.00)

## 4. Mode_Of_Transpo
*Reference table para sa pamasahe at uri ng sasakyan.*
- **Transpo_Id**: Unique ID (e.g., M01)
- **Vehicle_Type**: TRIKE, JEEP, BUS, VAN, LRT/MRT, BOAT, TAXI
- **Minimum_Fare**: Base fare amount (e.g., 13.00)

## 5. Section 1 DCR(Under going test)
*ito yung comment na section 1 sa DCR.html ang search field*
- correction and info, ang cover natin ay mga dental clinics, 
- Searching ng name or Clinic name, ayusin natin itong searching, mahalaga na hindi ito case sensitive at parang siyang ganito sa searching %search% kung mag equal sa search lalabas sa filtered result,
- lagyan natin ng suggestion sa baba ng search after maka kuha ng location, yung location na nakasave sa master list ang basis natin kung meron tayo malalapit na dentist or clinic na pwede puntahan

## 6. Section 1 DCR Not working based on ## 5.
*ilalagay ko dito ang mga ginawa natin sa ## 5 na hindi gumana or kulang*
- yung nearby may suggestion na for further test pa yun kung sakaling makalipat ako ng position or location, kulang padin ang location details ng mga nasa data natin e, gusto ko lang malaman hanggang ilan ang suggestion niya at gaano kalawak ang range, baka pwede na din tayo mag lagay ng option na makapag set ng range
- eto yung may issue padin, yung searching while typing, may record ako na ganito sa Full_Name "Henry Ganal", Clinic_Name "HenryG Dental Clinic", example nag try ako ng search enry tapos iba yung lumalabas, pag scroll ko nasa pinaka ilalim yung match niya, yung mga nasa unahan hindi naman match sa enry na nilagay ko
- note ko lang din, more on feature pa lang itong mga na test ko, hindi ko pa na test kapag pindot ng finish call and log transport kung anong magiging data na papasok kung tama ba walang kulang or hindi pumapasok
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
- **Dcr_Id**: Unique Entry ID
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
- **Doctor_Id**: Link to Master_List_Doctors ID
- **Visit_type**: Dito papasok kung nag promote,Order,Re-order or Deliver

## 3. WER
*Dito nililista ang lahat ng gastos sa biyahe papunta sa bawat doctor.*
- **Wer_Id**: Unique Transpo ID (e.g., TRP001)
- **Date**: YYYY-MM-DD
- **Doctor_Id**: Link to Master_List_Doctors ID
- **Dcr_Id**: Link to Daily_Call_Report ID
- **To_Location**: Destination clinic name
- **From_Location**: Starting point (e.g., Last Doctor Location)
- **GPS_From**: Starting point Live Location
- **GPS_To**: Destination Live Location 
- **Distance_KM**: Distance in KM
- **Mode_Of_Transpo**: Vehicle type link 
- **Amount**: Fare price (e.g., 50.00)
- **System_Price**: Price based on Distance, ito ay para sa suggested price natin


## 4. Mode_Of_Transpo
*Reference table para sa pamasahe at uri ng sasakyan.*
- **Transpo_Id**: Unique ID (e.g., M01)
- **Vehicle_Type**: TRIKE, JEEP, BUS, VAN, LRT/MRT, BOAT, TAXI
- **Minimum_Fare**: Base fare amount (e.g., 13.00)

## 5. Section 1 DCR(Done )
*ito yung comment na section 1 sa DCR.html ang search field*
- correction and info, ang cover natin ay mga dental clinics, 
- Searching ng name or Clinic name, ayusin natin itong searching, mahalaga na hindi ito case sensitive at parang siyang ganito sa searching %search% kung mag equal sa search lalabas sa filtered result,
- lagyan natin ng suggestion sa baba ng search after maka kuha ng location, yung location na nakasave sa master list ang basis natin kung meron tayo malalapit na dentist or clinic na pwede puntahan

## 6. Section 1 DCR Not working based on ## 5.(Done)
*ilalagay ko dito ang mga ginawa natin sa ## 5 na hindi gumana or kulang*
- yung nearby may suggestion na for further test pa yun kung sakaling makalipat ako ng position or location, kulang padin ang location details ng mga nasa data natin e, gusto ko lang malaman hanggang ilan ang suggestion niya at gaano kalawak ang range, baka pwede na din tayo mag lagay ng option na makapag set ng range
- eto yung may issue padin, yung searching while typing, may record ako na ganito sa Full_Name "Henry Ganal", Clinic_Name "HenryG Dental Clinic", example nag try ako ng search enry tapos iba yung lumalabas, pag scroll ko nasa pinaka ilalim yung match niya, yung mga nasa unahan hindi naman match sa enry na nilagay ko
- note ko lang din, more on feature pa lang itong mga na test ko, hindi ko pa na test kapag pindot ng finish call and log transport kung anong magiging data na papasok kung tama ba walang kulang or hindi pumapasok

## 7. Section 2 DCR(On going test)
*mag kakaroon tayo ng additional dito*
- complete na natin yung form ng section 2 based sa ## 1. Master_List_Doctors columns
- complete na din natin ang mga specialization ng mga Dentist, default nalang yung General Dentist
- sa address naman ang nilalagay ko lang ay Cabuyao, Laguna., Sta. Rosa, Laguna., San Pedro, Laguna., Calamba, Laguna., Los banos, Laguna.


## 8. Test Review(Done)
*eto yung mga additional at aayusin natin sa section 2*
- pwede ba tayo mag karoon ng option na Manual Typing sa Chapter_Status kung wala dun sa Choices, mas maganda siguro palitan nalang natin ng auto complete, para kung wala sa sa choices nakakapag input padin tayo

## 9. Section 2 Final(DONE)
*ito na yung last*
- ang required field lang natin ay Full_Name,Address,clinic_name the rest ay kung merong info pwede pa natin edit sa ibang part na ng app iyun, mahalaga muna itong section 2, palagyan ng * ang field na required

## 10. Section 3(Done) 
*okay naman na sakin ang design nito, back end nalang ang checking dito*
- pa check kung naka set ito na papasok sa ## 2. Daily_Call_Report **visit_type**, nag try ako kahapon walang pumapasok na data

## 11. Section 4
*nag update ako ng sheet column natin*
- pacheck ng mga new columns natin
- pa update ng section 4 natin gui
- gawin mo mas modern look pwede ka gumamit ng ES6+ or React,tailwind, icon
- mag lagay ng suggested price based sa distance
- same padin na pwede mag multiple vehicle
- para sa **Mode_Of_Transpo**: Vehicle type link  pa check ng ## 4. Mode_Of_Transpo

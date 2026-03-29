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
- **Clinic_Name**: Name of Hospital or Clinic
- **Dental_Chapter**: Local chapter affiliation
- **Chapter_Status**: Membership status
- **Other_Chapter**: Additional affiliations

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

## 5. Additional DCR form
*ito ang mga kulang sa last deployment natin ng dcr module*
- contact no para sa ating master list - *Resolved*
- GPS_location laging pending.. yung nalabas *Resolved*
- default QTY 0 lang, kasi wala pa kami talaga samples *Resolved*
- yung pag add ng doctor dapat ang form natin mayroon additional para sa Address, Contact_no, Clinic_Name *Resolved*
- kung mapapagana natin ang GPS_Location sa Master_List_Doctors at sa Daily_Call_Report maganda itong features para alam natin or may basis tayo sa pamasahe na ilalagay natin, dahil ako ay naka motor pinapalabas ko lang na ako ay commuter, kung hindi mapagana ang gps location pwede na ako mag lagay sa form ng dcr ng fare at vehicle_type manually input para lang mag karoon tayo ng data, mahalaga kasi ito para sa automate na pag gawa ko ng report *Resolved*

- Searching : maganda siguro ang scope ay Name or clinic name, yung gps may result na siya, pwede din siguro tayo mag based dun, kung may kaparehas ang gps sa master list natin pwede na mag suggest ng Doctor name pag tap sa search
-kapag nag Finish Call & Log fare na tayo, pwede natin update sa sheet natin yung gps_location sa masterlist, also gawa tayo ng Dcr_id sa sheet natin existing yung column,
-lagay tayo ng sample transpo amount based sa kung gaano kalayo yung  distance ng clinic, lalabas nalang siguro yung sample amount kapag nag select na tayo ng vehicle type
-tapos pwede din  tayo mag add ng another vehicle kung need natin ng additional transpo may time kasi na iba iba ang masasakyan mo putol putol
-nag dagdag ako ng column sa Daily_Call_Report na sheet, ang dinagdag ko ay Visit_type, ang magiging laman nito ay Deliver,Promote,Check Stocks,Re-order, idagdag din natin ito sa DCR form natin,
-nasira ang Doctor_Id sa Daily_Call_Report, okay naman sa Master_List_Doctors nag kakaroon siya kapag nag input sa dcr form natin
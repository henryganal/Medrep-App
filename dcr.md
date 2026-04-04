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
- **Price_Per_KM**: 
- **Min_Distance_KM**:

## 4.1 DATA
*eto ang table data sa sheet, currently ito talaga ang laman sa google sheet ng Mode_Of_Transpo*
```
Transpo_Id	Vehicle_Type	Minimum_Fare	Price_Per_KM	Min_Distance_KM
TRA-001	JEEP (Traditional)	13	4	1.8
TRA-002	JEEP (Modern)	15	4	2.2
TRA-003	BUS (Ordinary)	13	5	2.25
TRA-004	BUS (Aircon)	15	5	2.65
TRA-005	TAXI	45	0.5 (Flagdown)	13.50 (per km/min)
TRA-006	TRIKE	20.00-30.00	1.0-2.0	5.00-10.00

```

## 5. Section 1 DCR(Done )
*ito yung comment na section 1 sa DCR.html ang search field*
- correction and info, ang cover natin ay mga dental clinics, 
- Searching ng name or Clinic name, ayusin natin itong searching, mahalaga na hindi ito case sensitive at parang siyang ganito sa searching %search% kung mag equal sa search lalabas sa filtered result,
- lagyan natin ng suggestion sa baba ng search after maka kuha ng location, yung location na nakasave sa master list ang basis natin kung meron tayo malalapit na dentist or clinic na pwede puntahan

- search selection: after natin mag select ng dentist after mag search, may history na lalabas kung pang ilang visit na siya this month

## 6. Section 1 DCR Not working based on ## 5.(Done)
*ilalagay ko dito ang mga ginawa natin sa ## 5 na hindi gumana or kulang*
- yung nearby may suggestion na for further test pa yun kung sakaling makalipat ako ng position or location, kulang padin ang location details ng mga nasa data natin e, gusto ko lang malaman hanggang ilan ang suggestion niya at gaano kalawak ang range, baka pwede na din tayo mag lagay ng option na makapag set ng range
- eto yung may issue padin, yung searching while typing, may record ako na ganito sa Full_Name "Henry Ganal", Clinic_Name "HenryG Dental Clinic", example nag try ako ng search enry tapos iba yung lumalabas, pag scroll ko nasa pinaka ilalim yung match niya, yung mga nasa unahan hindi naman match sa enry na nilagay ko
- note ko lang din, more on feature pa lang itong mga na test ko, hindi ko pa na test kapag pindot ng finish call and log transport kung anong magiging data na papasok kung tama ba walang kulang or hindi pumapasok

## 7. Section 2 DCR(Done)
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
*nag update ako ng sheet column natin para sa section 4 ng dcr.html natin*
- pacheck ng mga new columns natin sa ## 3. WER saka ## 4. Mode_Of_Transpo
- pa update ng section 4 ng dcr.html natin na gui
- mag lagay ng suggested price based sa distance,ang distance ay based sa na record natin na location, example yung last location natin at location ngayon ay malalaman natin kung ilang KM ang distance dahil may record naman tayo kung saan ang huling location na pinuntahan natin, pwede natin gawing reference ito ## 4.1 DATA, itong reference ay para malaman kung magkano ang minimum fare per vehicle type.
- same padin na pwede mag multiple vehicle
- para sa **Mode_Of_Transpo**: Vehicle type link  pa check ng ## 4. Mode_Of_Transpo nakalagay doon ang vehicle type
- important din ito, mag lagay tayo ng field sa Wer natin na "from location" ito ay manual typing na auto complete din, ang lalabas sa suggestion is yung last na log sa dcr, kaya ito may manual typing feature is because may time na iba iba ang from at type of vehicle papunta sa current location or new doctor location, 
- mag kakaroon tayo ng option kung add from or add vehicle
-kapag nag add from, mag kakaroon ulit tayo ng new line na add from with vehicle type
-kapag add vehicle yung vehicle type lang ang pipiliin
-best features, kung may history na ang doctor ng transpo, may lalabas na suggestion sa baba kung ano yung last transpo na ginawa sa kanya, kapag na select mo yung last transpo, yun data na yun ang gagamitin para mag-log ng bagong data
```
*sa interpretasyon mo ito ang napansin ko, The rest ay okay, bukod sa nasa ibaba*


* Real-time System Price:
       * Kapag nag-input ka ng Distance_KM, automatic na kakalkulahin ng app ang
         System_Price base sa napiling sasakyan (halimbawa: JEEP Modern = 15 base
         fare + 4 per excess KM).

- hindi tayo mag iinput ng KM, dahil may data tayo na pwede mag calculate ng KM base sa gps log natin, pero kung hindi ito kaya ng ating app, aalisin nalang natin yung ganun basis ko lang naman iyon kung magkano ang ilalagay ko na presyo ng trasnpo.

 3. Sa Logic ng Submission
   * Dahil pwedeng multiple vehicles sa isang "From Location", ang bawat sasakyan
     ay mag-ge-generate ng sariling row sa WER sheet pero pareho sila ng
     From_Location at To_Location.

-oo pwede naman pareho sila pati doctor_id

```

```
*test result sa ating last changes*

- may error tayo sa console: 3617053183-mae_html_…ae_html_user.js:289 Uncaught 
zs {message: 'Error in protected function: getGPS is not defined', cause: ReferenceError: getGPS is not defined
    at <anonymous>:98:7
    at Ap (https://n-u5ycnmtxlv6ynfel…, g: true, stack: 'ReferenceError: getGPS is not defined\n    at <anon…3-mae_html_user_bin_i18n_mae_html_user.js:191:52)'}
zs	@	3617053183-mae_html_…ae_html_user.js:289
ys	@	3617053183-mae_html_…ae_html_user.js:287
c	@	3617053183-mae_html_…ae_html_user.js:286
a	@	3617053183-mae_html_…ae_html_user.js:191

-mamaya ko itest yung iba sa section 4

```
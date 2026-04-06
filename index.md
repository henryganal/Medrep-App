# Dashboard Review & Refactoring Plan (Index.html / Home)

Dito nakalista ang review at suggestions para sa ating Home Page/Dashboard base sa requirements sa `GEMINI.md`. Ang layunin ay gawing modular ang ating code gamit ang `include()` pattern at i-implement ang mga nawawalang features.

---

## 1. Current State Review
*   **Structure:** Ang `JavaScript.html` ay kasalukuyang monolithic (nandun lahat ng logic ng App at Home).
*   **Features:** May basic header, forecast, at priority doctor alert na tayo.
*   **Missing Requirements:**
    - Wala pa ang "Stock Receiving" status (Tue/Thu schedule).
    - Hindi pa modular ang components.
    - Ang navigation ay hardcoded pa sa `App` component.

---

## 2. Refactoring Suggestions
1.  **Modularization (Mandatory):** Ihiwalay ang Home Dashboard sa sariling file na `Home.html`.
2.  **Stock Receiving Alert:** Magdagdag ng card o alert para sa Stock Receiving kapag Martes o Huwebes.
3.  **Real-time Clock/Date:** Maganda kung may date/time display sa dashboard para sa field reps.
4.  **Dynamic Menu:** Ang menu items ay dapat madaling i-manage.

---

## 3. Implementation Plan (Per Session)

### Session 1: Modularization & Component Separation
*Layunin: Ihiwalay ang Dashboard UI mula sa main App logic.*
```javascript
// [Session 1] - Paghihiwalay ng Home component
// Gagawa tayo ng src/Home.html
function Home({ dash, loading, setView }) {
  return (
    // Dito ililipat ang buong JSX ng Dashboard
  );
}
```

### Session 2: Missing Dashboard Features
*Layunin: I-implement ang Stock Receiving at real-time data.*
```javascript
// [Session 2] - Stock Receiving Logic (Tue/Thu)
const isStockDay = () => {
  const day = new Date().getDay();
  return day === 2 || day === 4; // 2 = Tuesday, 4 = Thursday
};
```

### Session 3: Navigation & Routing Fix
*Layunin: Ayusin ang transition sa pagitan ng Home at DCR.*
```javascript
// [Session 3] - Refined Navigation in App component
function App() {
  const [view, setView] = useState('home');
  // Logic para sa dynamic component loading
}
```

---

## 4. Code Structure Suggestions

### Backend (`DB.js`)
Dapat may function na `getHomeStats()` na nagbabalik ng:
- `area` (current assignment)
- `forecast` (target amount)
- `priorityDoctor` (for delivery/collection)
- `stockStatus` (kung may receiving ba ngayon)

### Frontend (`Home.html`)
Dapat itong maging "Dumb Component" na tumatanggap lang ng props para mabilis ang rendering.

---

**Next Step:** Kapag okay na sa iyo ang planong ito, sisimulan na nating i-split ang `JavaScript.html` para magkaroon tayo ng malinis na `Home.html`.

Sheet name : Attendance_and_Sales

Columns

Date	Day	LOG IN	LOCATION	LOGOUT	LOCATION_OUT	CALLS	DMP	MEDICAL	COLLECTION	timein_ID

ang time in natin ay once na pindot ang time in button ang pag set ng location ay hindi via gps, pipili tayo sa mga address na nilalagay natin sa mga dentist eto ang list

San pedro, Laguna
Binan, laguna
Sta. Rosa, Laguna
Cabuyao, Laguna
Calamba, laguna
Los banos, laguna

same yan sa location ng time out

ang features ay nag count ito kung ilang oras kana sa area or sa field


### 5. Additional list sa Home natin
*
Dagdag tayo ng SO Monitoring 
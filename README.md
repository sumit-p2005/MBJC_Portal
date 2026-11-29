# Mahatma Basweshwar Junior College Management Portal (MBJC)
**Devnandra, Taluka Pathri, District Parbhani, Maharashtra, India**  
*Affiliated to Maharashtra State Board of Secondary and Higher Secondary Education (MSBSHSE) • Academic Year 2026–2027*

---

## 🏛️ 1. Architectural Visual Identity
The MBJC Portal is custom-designed based on the actual physical college building of **Mahatma Basweshwar Junior College** located in Devnandra, Maharashtra. 

### Official Color System
- **Primary Terracotta (`#A94730`)**: Main brand identity, action buttons, active tab highlights, and icons.
- **Deep Brick Red (`#853A2B`)**: Institutional top bar, headers, and primary accents.
- **Warm Peach (`#DCA58B`)**: Secondary badges, subtle borders, and highlights.
- **Light Peach (`#F0D6C5`)**: Secondary text, subtle banners, and subheadings.
- **Cream Background (`#F7EFE6`)**: Main page body canvas and warm earthy background.
- **Warm White Cards (`#FFFFFF`)**: Elevated cards, forms, tables, and dialog surfaces.
- **Dark Brown Headings (`#633B2E`)**: Prominent titles, typography, and section headers.
- **Main Text (`#39302C`)**: High-contrast body copy and readable prose.
- **Muted Text (`#88776C`)**: Informational labels, dates, and placeholders.
- **Olive Green (`#78815B`)**: Qualified roll-call attendance, paid fee statuses, and success indicators.
- **Light Green (`#EDF0E5`)**: Success badges and statistics backing.
- **Border Color (`#E8D8CA`)**: Warm hairline borders and card dividers.

---

## 💻 2. Technology Stack

- **Backend**:
  - C# (.NET 8.0 ASP.NET Core Web API)
  - RESTful API Architecture with Swagger UI (`/swagger`)
  - Thread-safe repository with persistent JSON storage (`mbjc_data_store.json`)
  - Session authorization and 6-digit ID credential verification
- **Frontend**:
  - React 19 + TypeScript + Vite
  - Tailwind CSS v4 (`@tailwindcss/vite`) with custom `@theme` tokens
  - Lucide React icons
- **Database & Storage**:
  - Dual Mode: Full standalone in-memory/localStorage **Demo Mode** (`DEMO_MODE=true`) + live C# REST API bridge
  - Production-ready Firebase Authentication & Firestore configuration schema across 13 collections.

---

## 👥 3. Institutional User Roles & Demo Credentials

| Role | 6-Digit ID | Default Password | Features & Access |
|---|---|---|---|
| **Admin / Principal** | `999999` | `Admin@123` | Full administrative control: student & faculty records, class curriculum, attendance audit, marks publication, manual fee recording & voucher generation, timetable management, circulars. |
| **Teacher / Lecturer** | `225001` | `Teacher@123` | Assigned classes only: daily roll-call attendance (Present/Absent/Late), 1-click "Mark All Present", examination marks entry (draft & submission), weekly teaching timetable. |
| **Teacher (Commerce)** | `225003` | `Teacher@123` | Assigned to Class XI & XII Commerce batches. |
| **Student 1 (1st Login)** | `125001` | `Student@123` | **Class XII Science (Rohan Kendre)**. Triggers **First Login Security Update** modal (`mustChangePassword: true`), requiring password change before dashboard access. |
| **Student 2** | `125002` | `Student@123` | **Class XII Commerce (Pooja Deshmukh)**. Direct access to student dashboard. |

> **Interactive 1-Click Fill**: Click any profile card on the login screen to autofill credentials instantly!

---

## 🚀 4. How to Run the Application

### Prerequisites
- .NET 8.0 SDK or higher (`dotnet --version`)
- Node.js v18+ and npm (`node --version`)

### Step 1: Start the C# ASP.NET Core API Backend
```bash
cd backend/MBJC.API
dotnet run --urls "http://localhost:5000"
```
- API Base URL: `http://localhost:5000/api`
- Interactive Swagger UI: `http://localhost:5000/swagger`

### Step 2: Start the React Frontend
In a new terminal window:
```bash
cd frontend
npm install
npm run dev -- --port 5173
```
- Frontend Web App: `http://localhost:5173`

---

## 📋 5. Key Portals & Implemented Functionality

### A. Student Portal
1. **Welcome Banner**: Sunlit photograph of the Mahatma Basweshwar Junior College campus building with a subtle warm cream overlay.
2. **Key Statistic Cards**: Cumulative Attendance Percentage (with 75% HSC board qualification indicator), Enrolled Subjects, Latest Exam Result, and Outstanding Fees.
3. **Attendance Module**: Subject-wise roll-call statistics and an interactive monthly calendar color-coded in Olive Green (Present), Red (Absent), and Yellow (Late).
4. **Timetable Module**: Weekly schedule (Monday to Saturday) detailing period timings, subject, lecturer, and room number.
5. **Results & Marks Module**: Unit Tests, Terminal Examinations, and Practical marks with total marks, percentages, grades (O, A+, A, B+, B, C, F), and official printable **Marksheet**.
6. **Fee Details**: Total fees, concession, paid amount, remaining fees, and printable official **MBJC Fee Receipt**.
7. **Notice Board**: Categorized circulars (General, Examination, Holiday, Fees, Important Circular) with downloadable attachments.

### B. Teacher Portal
1. **Assigned Batches**: Displays only classes and subjects assigned to the lecturer by the department.
2. **Attendance Management**:
   - Filter by Class (XI/XII), Stream (Science/Commerce/Arts), Division (A/B/C), Subject, and Date.
   - Loads enrolled student roster with instant status toggles (P/A/L).
   - 1-Click **Mark All Present** button.
   - Duplicate prevention prevents accidental double submissions for the same lecture.
3. **Marks Entry**:
   - Select exam, class, and subject.
   - Maximum marks validation preventing values above the limit or negative numbers.
   - **Save Draft** and **Submit Final Marks** options.
4. **Teaching Timetable**: Read-only weekly schedule for the faculty member.

### C. Admin / Principal Portal
1. **Executive Dashboard**: Statistics for Total Students, Total Teachers, Class XI, Class XII, Today's Attendance %, and Fee Realization. Stream distribution and fee collection charts.
2. **Student Management**: Add student (assigns 6-digit ID, initial password, sets `mustChangePassword=true`), edit details, search/filter, toggle active status, and print official **Student Credential Slip**.
3. **Teacher Management**: Add faculty, edit designations and qualifications, assign classes & subjects, toggle active status.
4. **Classes & Subjects**: Manage Class XI & XII Science, Commerce, and Arts subject curriculum with codes, assigned lecturers, and max marks.
5. **Attendance Audit**: Institutional audit history, low-attendance candidate tracking, and verified correction with mandatory audit trail notes.
6. **Examinations & Results**: Schedule Unit Tests, Terminal Exams, Annual Exams, and Practicals; review submitted marks; 1-click **Publish / Unpublish** toggle; print state board marksheets.
7. **Fee Management**: Manual in-person collection ledger (Cash, Cheque, Bank Transfer, DD), installment recording, and official printable **Fee Receipt** generation.
8. **Timetable Builder**: Full drag/row weekly master schedule editor across all classes and streams.
9. **Notices Management**: Issue announcements with urgent alert flags and target audience restrictions.
10. **Settings**: College overview, architectural color system reference, and demo data reset.

---

## 🔒 6. Firebase Firestore Production Configuration
To switch from Demo Mode to a live Google Firebase Firestore project, configure `frontend/.env`:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=mbjc-college.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mbjc-college
VITE_FIREBASE_STORAGE_BUCKET=mbjc-college.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

The system maps the 6-digit ID to the internal Firebase UID and validates tokens securely on the C# ASP.NET Core backend.

---

## 🏛️ Mahatma Basweshwar Junior College
*Devnandra, Taluka Pathri, District Parbhani, Maharashtra - 431506*  
*"कायकावे कैलास" (Work is Worship)*

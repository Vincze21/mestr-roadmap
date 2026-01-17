# Componenta Roadmap MESTR

Documentație completă pentru componenta Roadmap interactivă.

## 📁 Structură Fișiere

```
src/
├── components/
│   ├── Roadmap.jsx           # Componenta principală (orchestrator)
│   ├── RoadmapCard.jsx       # Card pentru fiecare quarter
│   └── MilestoneModal.jsx    # Modal pentru detalii milestone
├── data/
│   └── roadmapData.js        # Date structurate (2026-2028)
├── index.css                 # Animații CSS personalizate
└── App.jsx                   # Integration point
```

## 🎨 Funcționalități Implementate

### ✅ Core Features

1. **Timeline Interactiv**
   - 3 ani (2026, 2027, 2028)
   - 10 quarters totale
   - Layout responsive: Grid pe desktop, scroll pe mobile

2. **Status System**
   - `IN_PROGRESS`: Q1 2026 (albastru, pulsing animation)
   - `COMPLETED`: Milestone-uri finalizate (verde)
   - `UPCOMING`: Toate celelalte (gri)

3. **Progress Bar Sticky**
   - Afișează X/Y milestones completate
   - Progress bar animat (0-100%)
   - Sticky la top când scrollezi

4. **Carduri Quarter**
   - Header cu status color-coded
   - Lista de milestones (click pentru detalii)
   - Target quarter + Year target (Q4)
   - Hover: Scale 1.05 + shadow
   - Countdown pentru Demo Day (<30 zile)

5. **Modal Detaliat**
   - Importance: De ce e important milestone-ul
   - Context: Detalii despre impact
   - Quarter details: Context general Q
   - Close pe ESC / click outside / buton

6. **Animații**
   - Fade in on scroll (Intersection Observer)
   - Pulse slow pentru IN_PROGRESS
   - Slide up pentru modal
   - Hover effects pe carduri

### ✅ Extra Features

7. **Share Buttons**
   - LinkedIn
   - Twitter (X)
   - Facebook
   - Share URL + custom text

8. **Email Signup**
   - Form "Notify Me"
   - Placeholder pentru email service integration
   - Success message animated

9. **Export PDF**
   - Button "Download PDF"
   - Placeholder pentru html2canvas + jsPDF

10. **Countdown Timer**
    - Afișat doar pentru Demo Day (7 martie 2026)
    - Visible doar dacă <30 zile
    - Format: "Xd Xh"

## 🎯 Cum Updatezi Datele

### 1. Marchează Milestone ca Completat

Editează `src/data/roadmapData.js`:

```javascript
{
  id: "demo-day-1",
  text: "7 Martie: Primul Demo Day (Oradea)",
  completed: true, // Schimbă false → true
  // ...
}
```

### 2. Schimbă Status Quarter

```javascript
{
  id: "2026-q2",
  quarter: "Q2",
  status: "IN_PROGRESS", // Schimbă "UPCOMING" → "IN_PROGRESS"
  // ...
}
```

### 3. Adaugă Milestone Nou

```javascript
milestones: [
  {
    id: "new-milestone-id",
    text: "Descriere milestone nou",
    date: "2026-06-15", // Optional
    completed: false,
    importance: "De ce e important acest milestone",
    context: "Context mai amplu despre milestone"
  }
]
```

### 4. Updatează Current Quarter

```javascript
// În roadmapData object
currentYear: 2026,
currentQuarter: "Q2", // Schimbă când intri în Q nou
```

## 🎨 Customizare Culori

### Palette MESTR (definită în roadmapData.js)

Editează `tailwind.config.js` pentru a schimba culorile:

```javascript
theme: {
  extend: {
    colors: {
      primary: {...},    // Albastru
      accent: {...},     // Portocaliu (schimbă aici)
      success: {...},    // Verde
    }
  }
}
```

### Status Colors (în RoadmapCard.jsx)

```javascript
COMPLETED: 'from-green-500 to-emerald-600',
IN_PROGRESS: 'from-blue-600 to-indigo-700',
UPCOMING: 'from-gray-400 to-gray-500'
```

## 📱 Responsive Design

### Desktop (≥1024px)
- Grid 4 coloane (4 quarters vizibile simultan)
- Hover tooltips
- Full width modal

### Tablet (768px - 1023px)
- Grid 2 coloane
- Scroll vertical natural

### Mobile (<768px)
- Grid 1 coloană
- Stack vertical
- Touch-friendly buttons

## 🚀 Integrare în Alt Proiect

### 1. Standalone Usage

Copiază folderele:
```
src/components/Roadmap*.jsx
src/data/roadmapData.js
```

În proiectul tău:
```jsx
import Roadmap from './components/Roadmap';

function App() {
  return <Roadmap />;
}
```

### 2. Ca Pagină în Router

```jsx
// React Router v6
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Roadmap from './components/Roadmap';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/roadmap" element={<Roadmap />} />
        {/* alte rute */}
      </Routes>
    </BrowserRouter>
  );
}
```

### 3. Embedded în Dashboard

```jsx
function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Roadmap />
    </div>
  );
}
```

## 🔧 TODO: Funcționalități Viitoare

### 1. PDF Export (Real)
Instalează:
```bash
npm install html2canvas jspdf
```

Implementare în `Roadmap.jsx`:
```javascript
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const handleExportPDF = async () => {
  const element = document.getElementById('roadmap-container');
  const canvas = await html2canvas(element);
  const imgData = canvas.toDataURL('image/png');

  const pdf = new jsPDF('p', 'mm', 'a4');
  const imgWidth = 210;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
  pdf.save('mestr-roadmap.pdf');
};
```

### 2. Email Service Integration

**Opțiune A: Mailchimp**
```bash
npm install @mailchimp/mailchimp_marketing
```

**Opțiune B: ConvertKit**
```javascript
const handleEmailSubmit = async (e) => {
  e.preventDefault();

  const response = await fetch('https://api.convertkit.com/v3/forms/{FORM_ID}/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: 'YOUR_API_KEY',
      email: email
    })
  });

  if (response.ok) {
    setEmailSubmitted(true);
  }
};
```

**Opțiune C: Simple Backend**
```javascript
const handleEmailSubmit = async (e) => {
  e.preventDefault();

  await fetch('/api/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });

  setEmailSubmitted(true);
};
```

### 3. Analytics Tracking

Adaugă Google Analytics sau Plausible:
```javascript
const handleMilestoneClick = (milestone, quarter) => {
  // Track click
  if (window.gtag) {
    window.gtag('event', 'milestone_click', {
      milestone_id: milestone.id,
      quarter: quarter.quarter,
      year: quarter.year
    });
  }

  setSelectedMilestone(milestone);
  setSelectedQuarter(quarter);
};
```

### 4. Admin Panel pentru Update-uri

Creează un admin panel pentru a edita milestones fără să editezi codul:
- Form pentru adăugare milestone
- Checkbox pentru completare
- Date picker pentru deadline-uri
- Salvare în database (Firebase, Supabase, etc.)

## 🎭 Tone & Copy Guidelines

Când adaugi noi milestones, respectă tonul MESTR:

✅ **DA:**
- "Lansare curs Expert (12 săpt, 5.997 RON)"
- "150k RON profit NET → Decizie GO Cluj"
- "Validare model: Show-up >75%, Conversie >35%"

❌ **NU:**
- "Poate că vom lansa cursul Expert"
- "Sperăm să fim profitabili"
- "Încercăm să validăm modelul"

**Principii:**
- Specific (nu vag)
- Numeric (nu "many", ci "150")
- Trigger-based ("→ Decizie X")
- Agresiv dar realist

## 📊 Metrics Tracking

### KPIs de urmărit:
- Total milestones: `roadmapData.getTotalMilestones()`
- Completed: `roadmapData.getCompletedMilestones()`
- Progress %: `(completed / total) * 100`

### Cum adaugi noi KPIs:

În `roadmapData.js`:
```javascript
export const roadmapData = {
  // ...

  getYearProgress(year) {
    const yearData = this.years.find(y => y.year === year);
    let completed = 0, total = 0;

    yearData.quarters.forEach(q => {
      q.milestones.forEach(m => {
        total++;
        if (m.completed) completed++;
      });
    });

    return { completed, total, percent: (completed / total) * 100 };
  }
};
```

## 🐛 Known Issues & Solutions

### 1. Modal nu se închide pe mobile
**Fix:** Adaugă `onClick={onClose}` pe overlay în `MilestoneModal.jsx`

### 2. Countdown nu se updatează
**Fix:** Verifică timezone-ul în `RoadmapCard.jsx`. Folosește `new Date('2026-03-07T00:00:00Z')`

### 3. Animații lag pe mobile
**Fix:** Reduce complexitatea gradient-urilor sau folosește `will-change: transform`

### 4. Progress bar nu se updatează
**Fix:** Verifică că `completed: true` e setat corect în `roadmapData.js`

## 🚀 Performance Optimization

### Lazy Load Images (dacă adaugi)
```jsx
<img loading="lazy" src="..." alt="..." />
```

### Memoization pentru carduri
```jsx
import { memo } from 'react';

const RoadmapCard = memo(({ quarter, year, onMilestoneClick }) => {
  // ...
});
```

### Virtualization pentru multe quarters (>20)
```bash
npm install react-window
```

## 📝 Changelog

### v1.0.0 (2026-01-17)
- ✅ Timeline interactiv 2026-2028
- ✅ 10 quarters, ~40 milestones
- ✅ Modal detaliat per milestone
- ✅ Progress bar + countdown
- ✅ Share buttons (LinkedIn, Twitter, Facebook)
- ✅ Email signup form
- ✅ Responsive design
- ✅ Animations (fade in, pulse, hover)

### Viitor
- [ ] PDF export real (html2canvas + jsPDF)
- [ ] Email service integration (Mailchimp/ConvertKit)
- [ ] Analytics tracking
- [ ] Admin panel pentru update-uri
- [ ] Dark mode toggle

---

**Întrebări?** Consultă codul sau deschide un issue pe GitHub.

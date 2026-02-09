# Smart Study Planner 📚

## Project Overview

**Smart Study Planner** is a complete web-based study management application built with vanilla HTML, CSS, and JavaScript. It helps students organize their study schedule, track progress, manage tasks, and maintain consistent study habits with a modern, user-friendly interface.

This is a **fully functional, beginner-friendly** application perfect for learning web development with DOM manipulation, localStorage, and event handling.

---

## Features ✨

### 1. **Dashboard**

- Clean overview of your study progress
- Daily study goal setter (hours/minutes)
- Quick statistics (total, completed, pending tasks)
- Subject management (add/remove subjects)
- Quick study timer (Pomodoro-style)
- Upcoming tasks preview
- Motivational quotes with refresh button
- Study reminder popup

### 2. **Task Manager**

- Add new study tasks with:
  - Task title and description
  - Subject selection
  - Deadline date
  - Priority levels (Low, Medium, High)
- Visual task indicators (color-coded by priority)
- Mark tasks as completed
- Edit or delete tasks
- Filter tasks (All, Pending, Completed)
- Days until deadline counter
- Show overdue warning

### 3. **Weekly Timetable**

- Visual schedule for all 7 days
- Add study slots with:
  - Day selection
  - Subject
  - Start and end times
- Remove schedules easily
- Color-coded schedule items
- Organized by day of the week

### 4. **Progress Report**

- Overall task completion percentage
- Subject-wise progress tracking
- Study streak counter
- Weekly statistics (tasks completed, hours studied, daily average)
- Detailed task report table
- Visual progress bars

### 5. **Additional Features**

- **Dark/Light Mode Toggle** - Eye-friendly interface
- **LocalStorage Integration** - Data persists after browser refresh
- **Study Timer** - Customizable timer (1-180 minutes)
- **Motivational Quotes** - Random quotes to keep you inspired
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Modern UI** - Gradient buttons, smooth animations, clean cards

---

## Project Structure

```
Smart Study Planner/
│
├── index.html          # Main HTML file (structure & layout)
├── style.css          # All styling (responsive, dark mode)
├── script.js          # All functionality (JavaScript logic)
└── README.md          # This documentation file
```

### File Descriptions

#### **index.html** (Main Structure)

- Single-page application with multiple sections
- Semantic HTML5 structure
- Navigation bar with theme toggle
- Four main sections:
  - Dashboard
  - Task Manager
  - Timetable
  - Progress Report
- Forms for adding tasks, subjects, schedules
- Popup for reminders

**Key Elements:**

- `<header class="navbar">` - Navigation and theme toggle
- `<section id="dashboard">` - Main dashboard view
- `<section id="tasks">` - Task management section
- `<section id="timetable">` - Weekly schedule view
- `<section id="progress">` - Progress tracking and reports

#### **style.css** (Complete Styling)

- **1000+ lines** of professional CSS
- Custom CSS variables for easy theming
- Responsive grid layouts
- Dark mode support
- Smooth animations and transitions
- Gradient backgrounds and buttons
- Mobile-first approach
- Accessibility features

**Key Features:**

- Color system with CSS variables
- Responsive breakpoints (desktop, tablet, mobile)
- Shadow effects and hover animations
- Progress bar styling
- Card-based layout system
- Form input styling
- Table styling for reports

#### **script.js** (Complete Logic)

- **700+ lines** of well-commented JavaScript
- Organized into logical sections
- DOM manipulation and event handling
- LocalStorage management
- Data structures and algorithms

**Key Functions:**

- Task management (add, edit, delete, complete)
- Subject management
- Timetable scheduling
- Progress calculations
- Timer functionality
- Dark mode toggle
- Data persistence

---

## How to Run the Project

### **Method 1: Direct File Opening (Simplest)**

1. Download or clone all three files:
   - `index.html`
   - `style.css`
   - `script.js`

2. Place them in the same folder

3. Double-click `index.html` to open in your default browser

4. Start using the application!

### **Method 2: Using Live Server (Recommended)**

1. Install Visual Studio Code
2. Install the "Live Server" extension
3. Right-click on `index.html`
4. Select "Open with Live Server"
5. Browser opens automatically with live reload enabled

### **Method 3: Using Python's Built-in Server**

1. Open Command Prompt/Terminal in the project folder
2. Run: `python -m http.server 8000`
3. Open browser and go to: `http://localhost:8000`

---

## How the Application Works

### **1. Data Management with LocalStorage**

All user data is saved to browser's LocalStorage and persists after page refresh.

```javascript
// Data structure
const appData = {
  tasks: [
    {
      id: 1234567890,
      title: "Complete Math Chapter 5",
      subject: "Mathematics",
      description: "Solve all examples and exercises",
      deadline: "2026-02-15",
      priority: "high",
      completed: false,
      dateCreated: "2026-02-09T10:30:00Z",
    },
  ],
  subjects: ["Mathematics", "Physics", "Chemistry"],
  schedules: [
    {
      id: 1234567891,
      day: "Monday",
      subject: "Physics",
      startTime: "09:00",
      endTime: "10:30",
    },
  ],
  dailyGoal: { hours: 3, minutes: 30 },
  studiedTime: { hours: 1, minutes: 45 },
};
```

### **2. User Interaction Flow**

**Adding a Task:**

1. User navigates to "Tasks" section
2. Fills in task form (title, subject, deadline, priority)
3. Clicks "Add Task" button
4. JavaScript adds task to `appData.tasks`
5. Task is saved to localStorage
6. UI is updated to show the new task
7. Progress report is recalculated

**Completing a Task:**

1. User clicks "✓ Complete" button on task
2. Task's `completed` property is toggled
3. Data is saved to localStorage
4. UI updates to show strikethrough
5. Progress percentage is recalculated
6. Dashboard statistics updated

### **3. Progress Calculation**

```javascript
// Formula for overall progress
overallPercentage = (completedTasks / totalTasks) * 100;

// Formula for subject progress
subjectPercentage = (completedTasksInSubject / totalTasksInSubject) * 100;

// Days until deadline
daysLeft = Math.ceil((deadlineDate - today) / (1000 * 3600 * 24));
```

### **4. Timer Functionality**

- User sets minutes (1-180)
- Timer counts down in hours:minutes:seconds format
- When time ends, studied time is added to daily total
- Daily progress bar updates automatically
- Data is saved to localStorage

### **5. Dark Mode Toggle**

```javascript
// Toggles class on body
document.body.classList.toggle("dark-mode");

// All colors change via CSS variables
// --bg-primary, --text-primary, etc.
```

### **6. Section Navigation**

```javascript
// Clicking nav buttons calls switchSection()
// Hides all sections, shows selected one
// Updates active button styling
// Refreshes section-specific data
```

---

## Code Comments Explanation

### **HTML Comments** (index.html)

- `<!-- ===== SECTION NAME ===== -->` - Section dividers
- Used to organize different parts of the form and layout
- Help developers understand structure at a glance

### **CSS Comments** (style.css)

- `/* ============================================================ */` - Section headers
- `/* Key Features: */` - Explanations of what each section does
- Organized into logical groups (Typography, Buttons, Cards, etc.)
- CSS variables section at the top for easy customization

### **JavaScript Comments** (script.js)

```javascript
/**
 * Function description in JSDoc format
 * @param {type} paramName - Parameter description
 * @returns {type} Return value description
 */
function functionName(paramName) {
  // Inline comments explain complex logic
  // Code organized into numbered sections
}
```

**JavaScript Organization:**

1. **Initialize Data** - AppData structure and constants
2. **DOM Ready** - Page load initialization
3. **Event Listeners** - All click handlers setup
4. **Section Switching** - Navigation logic
5. **Theme Toggle** - Dark/Light mode
6. **Subject Management** - Add/remove/update subjects
7. **Task Management** - CRUD operations for tasks
8. **Timetable** - Schedule management
9. **Goals & Timer** - Study tracking
10. **Progress Reports** - Calculations and displays
11. **Utilities** - Helper functions
12. **LocalStorage** - Data persistence
13. **Initialization** - Final setup

---

## Key JavaScript Concepts Used

### 1. **DOM Manipulation**

```javascript
// Selecting elements
document.getElementById("taskTitle");
document.querySelectorAll(".task-item");

// Modifying elements
element.innerHTML = newContent;
element.classList.add("active");
element.style.width = "50%";
```

### 2. **Event Listeners**

```javascript
// Button clicks
button.addEventListener("click", function () {
  // Handle click
});

// Form submission
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent page reload
  // Handle form
});
```

### 3. **Array Methods**

```javascript
// Filter completed tasks
completedTasks = appData.tasks.filter((t) => t.completed);

// Map to render tasks
taskHTML = tasks.map((task) => `<div>${task.title}</div>`).join("");

// Sort tasks by deadline
tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
```

### 4. **LocalStorage**

```javascript
// Save data
localStorage.setItem("key", JSON.stringify(data));

// Load data
const data = JSON.parse(localStorage.getItem("key"));

// Remove data
localStorage.removeItem("key");
```

### 5. **Date Handling**

```javascript
// Get current date
new Date();

// Compare dates
new Date(deadline) - new Date();

// Format date
date.toLocaleDateString("en-US", options);
```

---

## Features Breakdown & Code Location

### **Dark Mode Toggle**

**Files:** All three (HTML button, CSS variables, JS toggle)
**How it works:**

- Clicking theme button toggles 'dark-mode' class on body
- All colors defined as CSS variables that change in dark-mode
- User preference saved to localStorage

### **Task Management**

**File:** script.js - Section 7
**Functions:**

- `addTask()` - Create new task
- `deleteTask()` - Remove task
- `toggleTaskComplete()` - Mark complete/incomplete
- `renderTasksList()` - Display tasks

### **Data Persistence**

**File:** script.js - Section 16
**Functions:**

- `saveDataToLocalStorage()` - Save all data
- `loadDataFromLocalStorage()` - Load data on page open

### **Progress Tracking**

**File:** script.js - Section 11
**Calculations:**

- Overall completion percentage
- Subject-wise progress
- Study streak
- Weekly statistics

### **Responsive Design**

**File:** style.css - Media queries at bottom
**Breakpoints:**

- Desktop: 1200px+
- Tablet: 768px - 1200px
- Mobile: Below 768px
- Small Mobile: Below 480px

---

## Customization Guide

### **1. Change Color Scheme**

Edit CSS variables in `style.css`:

```css
:root {
  --primary-color: #6366f1; /* Change this */
  --secondary-color: #ec4899; /* Change this */
  --success-color: #10b981; /* Change this */
  /* ... etc */
}
```

### **2. Add More Quotes**

Edit `quotes` array in `script.js`:

```javascript
const quotes = [
  "Your quote here",
  "Another quote",
  // Add more...
];
```

### **3. Change Timer Default**

In `script.js`, find:

```javascript
<input type="number" id="timerMinutes" min="0" max="180" value="25" placeholder="Minutes">
```

Change `value="25"` to any number you want.

### **4. Modify Grid Layout**

In `style.css`, find `.dashboard-grid`:

```css
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
```

Change `300px` to adjust card sizes.

---

## Future Improvements & Enhancement Ideas

### **1. Advanced Features**

- [ ] User authentication (login/signup)
- [ ] Cloud sync across devices
- [ ] Multiple user profiles
- [ ] Calendar view (instead of just weekly)
- [ ] Recurring tasks
- [ ] Subject-specific goals

### **2. Data Features**

- [ ] Export data as PDF/CSV
- [ ] Import data from CSV
- [ ] Backup/Restore functionality
- [ ] Cloud storage integration (Firebase)

### **3. UI/UX Improvements**

- [ ] Drag-and-drop tasks
- [ ] Task templates
- [ ] Analytics dashboard with charts (Chart.js)
- [ ] Notifications/sound alerts
- [ ] Customizable color themes
- [ ] Tutorial/onboarding guide

### **4. Social Features**

- [ ] Share progress with friends
- [ ] Study groups
- [ ] Leaderboard
- [ ] Study buddy matching

### **5. AI Features**

- [ ] Smart task suggestions
- [ ] Optimal schedule recommendation
- [ ] Productivity analysis
- [ ] Personalized learning paths

### **6. Technical Improvements**

- [ ] Service Workers (Offline support)
- [ ] Progressive Web App (PWA)
- [ ] Improved performance optimization
- [ ] Unit tests
- [ ] API integration for backend
- [ ] Mobile app version (React Native/Flutter)

### **7. Study Features**

- [ ] Focus mode (distraction blocker)
- [ ] Pomodoro timer presets
- [ ] Study streak leaderboard
- [ ] Achievement/badge system
- [ ] Collaborative studying
- [ ] Note-taking integration

---

## Browser Compatibility

| Browser | Support            |
| ------- | ------------------ |
| Chrome  | ✅ Full Support    |
| Firefox | ✅ Full Support    |
| Safari  | ✅ Full Support    |
| Edge    | ✅ Full Support    |
| IE 11   | ⚠️ Partial Support |

**Note:** This project uses modern JavaScript (ES6+). For IE support, code would need to be transpiled.

---

## Troubleshooting

### **Problem: Data not saving**

**Solution:** Check if localStorage is enabled in browser settings. Clear cache and try again.

### **Problem: Styles not loading**

**Solution:** Ensure `style.css` is in the same folder as `index.html`. Check browser console for errors.

### **Problem: Buttons not working**

**Solution:** Verify `script.js` is in the same folder. Open browser console (F12) for errors.

### **Problem: Timer not working**

**Solution:** Check browser console for JavaScript errors. Ensure JavaScript is enabled.

### **Problem: Dark mode not persisting**

**Solution:** This is expected - dark mode preference saves but resets if localStorage is cleared.

---

## Performance Tips

1. **Optimize for Mobile:** Browser DevTools → Device Toolbar
2. **Check Console:** F12 → Console tab for errors
3. **LocalStorage Limits:** Don't add 10,000+ tasks (limit ~5MB)
4. **Browser Cache:** Ctrl+Shift+Delete to clear cache

---

## Learning Resources

### **Concepts Used in This Project**

1. **HTML5 Semantic Tags**
   - `<section>`, `<header>`, `<footer>`, `<nav>`

2. **CSS3 Features**
   - CSS Grid, Flexbox, CSS Variables, Media Queries
   - Transitions, Animations, Gradients

3. **JavaScript ES6+**
   - Arrow functions, Template literals, Destructuring
   - Array methods (map, filter, sort), Spread operator

4. **Web APIs**
   - DOM API, LocalStorage API, Date API

### **Recommended Resources**

- MDN Web Docs: https://developer.mozilla.org
- CSS-Tricks: https://css-tricks.com
- JavaScript.info: https://javascript.info

---

## License

This project is open source and available for educational purposes. Feel free to modify and distribute.

---

## Credits & Support

**Created:** February 2026
**Version:** 1.0.0
**Type:** Educational Project

For questions or suggestions, feel free to modify the code!

---

## Quick Start Checklist

- [ ] Download all 3 files (HTML, CSS, JS)
- [ ] Place them in the same folder
- [ ] Open HTML file in browser
- [ ] Add your first subject
- [ ] Create a task
- [ ] Set a daily goal
- [ ] Start using!

---

## Video Tutorial Breakdown

If you were to create tutorial videos, cover these topics:

1. **Getting Started (2 min)** - Opening and understanding the interface
2. **Adding Tasks (3 min)** - Creating and managing tasks
3. **Setting Goals (2 min)** - Daily goal tracking
4. **Using Timer (2 min)** - Study sessions
5. **Timetable Setup (3 min)** - Weekly scheduling
6. **Progress Tracking (2 min)** - Understanding reports
7. **Code Walkthrough (10 min)** - How it works internally

---

## Summary

**Smart Study Planner** is a complete, production-ready application that demonstrates:

✅ Modern web design principles
✅ Responsive design patterns
✅ State management with localStorage
✅ Event-driven programming
✅ DOM manipulation techniques
✅ Clean, maintainable code
✅ User-friendly interface
✅ Comprehensive functionality

Perfect for students learning web development or anyone wanting to improve their study habits!

**Happy Studying! 📚✨**

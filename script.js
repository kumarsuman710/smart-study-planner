/* ============================================================
   SMART STUDY PLANNER - JAVASCRIPT FILE
   ============================================================
   
   This JavaScript file handles:
   - DOM manipulation and event listeners
   - Data management with LocalStorage
   - Task CRUD operations (Create, Read, Update, Delete)
   - Subject management
   - Timetable scheduling
   - Progress tracking and calculations
   - Dark/Light mode toggle
   - Study timer functionality
   - Motivational quotes
   - Study reminders
   ============================================================ */

// ============================================================
// 1. INITIALIZE DATA STRUCTURES & CONSTANTS
// ============================================================

// Store all application data
const appData = {
    tasks: [],
    subjects: [],
    schedules: [],
    dailyGoal: { hours: 0, minutes: 0 },
    studiedTime: { hours: 0, minutes: 0 },
    timerInterval: null,
    timerSeconds: 0,
    darkMode: localStorage.getItem('darkMode') === 'true'
};

// Motivational quotes
const quotes = [
    "Success is the sum of small efforts repeated day in and day out.",
    "The expert in anything was once a beginner.",
    "Your limitation—it's only your imagination. Push beyond it.",
    "Study hard, do well, and go to Harvard!",
    "Consistency is the hallmark of the untalented.",
    "I never teach my pupils; I only attempt to provide the conditions in which they can learn.",
    "Education is not the filling of a pail, but the lighting of a fire.",
    "Success is no accident. It is hard work, perseverance, learning, studying, sacrifice and most of all, love.",
    "Dream big and dare to fail.",
    "Your time is limited, don't waste it living someone else's life."
];

// ============================================================
// 2. INITIALIZE APPLICATION ON PAGE LOAD
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Smart Study Planner Initialized');
    
    // Load data from localStorage
    loadDataFromLocalStorage();
    
    // Setup dark mode
    setupDarkMode();
    
    // Render initial UI
    renderSubjectsList();
    renderTasksList('all');
    renderTimetable();
    updateProgressReport();
    updateDashboardStats();
    displayRandomQuote();
    
    // Setup event listeners
    setupEventListeners();
    
    // Display current date
    displayCurrentDate();
    
    // Show study reminder after 5 seconds
    setTimeout(showStudyReminder, 5000);
});

// ============================================================
// 3. EVENT LISTENERS SETUP
// ============================================================

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchSection(this.dataset.section);
        });
    });

    // Dashboard
    document.getElementById('setGoalBtn').addEventListener('click', setDailyGoal);
    document.getElementById('addSubjectBtn').addEventListener('click', addSubject);
    document.getElementById('newQuoteBtn').addEventListener('click', displayRandomQuote);
    document.getElementById('startTimerBtn').addEventListener('click', startTimer);
    document.getElementById('stopTimerBtn').addEventListener('click', stopTimer);
    document.getElementById('dismissBtn').addEventListener('click', dismissReminder);

    // Task Manager
    document.getElementById('taskForm').addEventListener('submit', addTask);
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all filter buttons
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Render tasks with selected filter
            renderTasksList(this.dataset.filter);
        });
    });

    // Timetable
    document.getElementById('scheduleForm').addEventListener('submit', addSchedule);

    // Progress Report
    document.getElementById('clearDataBtn').addEventListener('click', clearAllData);

    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleDarkMode);

    // Update subject select dropdowns when page changes
    const subjectSelects = ['taskSubject', 'scheduleSubject'];
    subjectSelects.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', function() {
                // Just to trigger updates
            });
        }
    });
}

// ============================================================
// 4. SECTION SWITCHING
// ============================================================

/**
 * Switch between different sections of the application
 * @param {string} sectionName - Name of the section to display
 */
function switchSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionName);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Update active button in navbar
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === sectionName) {
            btn.classList.add('active');
        }
    });

    // Refresh section-specific data
    if (sectionName === 'timetable') {
        renderTimetable();
        updateSubjectDropdowns();
    } else if (sectionName === 'tasks') {
        updateSubjectDropdowns();
    } else if (sectionName === 'progress') {
        updateProgressReport();
    }
}

// ============================================================
// 5. DARK MODE TOGGLE
// ============================================================

/**
 * Setup dark mode based on stored preference
 */
function setupDarkMode() {
    if (appData.darkMode) {
        document.body.classList.add('dark-mode');
        document.getElementById('themeToggle').textContent = '☀️';
    }
}

/**
 * Toggle between dark and light mode
 */
function toggleDarkMode() {
    appData.darkMode = !appData.darkMode;
    document.body.classList.toggle('dark-mode');
    
    // Update button icon
    const icon = appData.darkMode ? '☀️' : '🌙';
    document.getElementById('themeToggle').textContent = icon;
    
    // Save preference to localStorage
    localStorage.setItem('darkMode', appData.darkMode);
}

// ============================================================
// 6. SUBJECT MANAGEMENT
// ============================================================

/**
 * Add a new subject
 */
function addSubject() {
    const input = document.getElementById('subjectInput');
    const subjectName = input.value.trim();

    // Validation
    if (!subjectName) {
        alert('Please enter a subject name');
        return;
    }

    if (appData.subjects.includes(subjectName)) {
        alert('Subject already exists');
        return;
    }

    // Add subject to array
    appData.subjects.push(subjectName);

    // Clear input
    input.value = '';

    // Save to localStorage
    saveDataToLocalStorage();

    // Update UI
    renderSubjectsList();
    updateSubjectDropdowns();
}

/**
 * Remove a subject
 * @param {string} subjectName - Name of subject to remove
 */
function removeSubject(subjectName) {
    if (confirm(`Are you sure you want to delete "${subjectName}"?`)) {
        // Remove from subjects array
        appData.subjects = appData.subjects.filter(s => s !== subjectName);
        
        // Remove tasks associated with this subject
        appData.tasks = appData.tasks.filter(task => task.subject !== subjectName);
        
        // Remove schedules associated with this subject
        appData.schedules = appData.schedules.filter(schedule => schedule.subject !== subjectName);

        // Save and re-render
        saveDataToLocalStorage();
        renderSubjectsList();
        updateSubjectDropdowns();
        renderTasksList('all');
        renderTimetable();
    }
}

/**
 * Render subjects list with remove buttons
 */
function renderSubjectsList() {
    const container = document.getElementById('subjectsList');
    
    if (appData.subjects.length === 0) {
        container.innerHTML = '<p class="empty-state">No subjects added yet.</p>';
        return;
    }

    container.innerHTML = appData.subjects.map(subject => `
        <div class="subject-tag">
            ${subject}
            <button type="button" class="remove-subject" onclick="removeSubject('${subject}')">×</button>
        </div>
    `).join('');
}

/**
 * Update all subject dropdowns in the application
 */
function updateSubjectDropdowns() {
    const selects = document.querySelectorAll('#taskSubject, #scheduleSubject');
    
    selects.forEach(select => {
        const currentValue = select.value;
        
        // Clear existing options (except the first placeholder)
        while (select.options.length > 1) {
            select.remove(1);
        }
        
        // Add subjects as options
        appData.subjects.forEach(subject => {
            const option = document.createElement('option');
            option.value = subject;
            option.textContent = subject;
            select.appendChild(option);
        });
        
        // Restore previous value if it still exists
        if (appData.subjects.includes(currentValue)) {
            select.value = currentValue;
        }
    });
}

// ============================================================
// 7. TASK MANAGEMENT
// ============================================================

/**
 * Add a new task
 */
function addTask(event) {
    event.preventDefault();

    // Get form values
    const task = {
        id: Date.now(), // Unique ID using timestamp
        title: document.getElementById('taskTitle').value,
        subject: document.getElementById('taskSubject').value,
        description: document.getElementById('taskDescription').value,
        deadline: document.getElementById('taskDeadline').value,
        priority: document.getElementById('taskPriority').value,
        completed: false,
        dateCreated: new Date().toISOString()
    };

    // Validation
    if (!task.title || !task.subject || !task.deadline) {
        alert('Please fill in all required fields');
        return;
    }

    // Add to tasks array
    appData.tasks.push(task);

    // Reset form
    event.target.reset();

    // Save and update UI
    saveDataToLocalStorage();
    renderTasksList('all');
    updateProgressReport();
    updateDashboardStats();
    renderUpcomingTasks();

    console.log('Task added:', task);
    alert('Task added successfully!');
}

/**
 * Delete a task
 * @param {number} taskId - ID of task to delete
 */
function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        appData.tasks = appData.tasks.filter(task => task.id !== taskId);
        saveDataToLocalStorage();
        renderTasksList('all');
        updateProgressReport();
        updateDashboardStats();
        renderUpcomingTasks();
    }
}

/**
 * Toggle task completion status
 * @param {number} taskId - ID of task to toggle
 */
function toggleTaskComplete(taskId) {
    const task = appData.tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveDataToLocalStorage();
        renderTasksList('all');
        updateProgressReport();
        updateDashboardStats();
        renderUpcomingTasks();
        
        // Show celebration message
        if (task.completed) {
            alert('🎉 Great job! Task marked as complete!');
        }
    }
}

/**
 * Start editing a task inline
 * @param {number} taskId - ID of task to edit
 */
function startEditTask(taskId) {
    const task = appData.tasks.find(t => t.id === taskId);
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
    
    if (!task || !taskElement) return;

    // Hide action buttons
    taskElement.querySelector('.task-actions').style.display = 'none';
    
    // Show edit form
    const editForm = taskElement.querySelector('.task-inline-edit');
    editForm.classList.add('active');
    editForm.querySelector('.edit-task-title').value = task.title;
}

/**
 * Cancel task editing
 * @param {number} taskId - ID of task
 */
function cancelEditTask(taskId) {
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
    if (!taskElement) return;

    // Show action buttons
    taskElement.querySelector('.task-actions').style.display = 'flex';
    
    // Hide edit form
    const editForm = taskElement.querySelector('.task-inline-edit');
    editForm.classList.remove('active');
}

/**
 * Save edited task
 * @param {number} taskId - ID of task
 */
function saveEditedTask(taskId) {
    const task = appData.tasks.find(t => t.id === taskId);
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
    
    if (!task || !taskElement) return;

    const newTitle = taskElement.querySelector('.edit-task-title').value.trim();

    if (!newTitle) {
        alert('Task title cannot be empty');
        return;
    }

    task.title = newTitle;
    saveDataToLocalStorage();
    renderTasksList('all');
    updateDashboardStats();
}

/**
 * Render tasks based on filter
 * @param {string} filter - Filter type: 'all', 'pending', or 'completed'
 */
function renderTasksList(filter = 'all') {
    const container = document.getElementById('tasksList');

    // Filter tasks
    let filteredTasks = appData.tasks;
    if (filter === 'completed') {
        filteredTasks = appData.tasks.filter(t => t.completed);
    } else if (filter === 'pending') {
        filteredTasks = appData.tasks.filter(t => !t.completed);
    }

    // Sort by deadline
    filteredTasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    // Check if no tasks
    if (filteredTasks.length === 0) {
        container.innerHTML = '<p class="empty-state">No tasks found.</p>';
        return;
    }

    // Render tasks
    container.innerHTML = filteredTasks.map(task => {
        const daysLeft = getDaysUntilDeadline(task.deadline);
        const isOverdue = daysLeft < 0;
        
        return `
            <div class="task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority" data-task-id="${task.id}">
                <div class="task-header">
                    <h4 class="task-title">${escapeHtml(task.title)}</h4>
                    <span class="task-badge ${task.priority}">${task.priority.toUpperCase()}</span>
                </div>
                
                ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
                
                <div class="task-meta">
                    <div class="task-meta-item">
                        <span>📚</span>
                        <span>${task.subject}</span>
                    </div>
                    <div class="task-meta-item">
                        <span>📅</span>
                        <span>${task.deadline}</span>
                    </div>
                    <div class="task-meta-item">
                        <span>${isOverdue ? '⚠️' : '⏰'}</span>
                        <span>${isOverdue ? 'Overdue' : `${daysLeft} days left`}</span>
                    </div>
                </div>
                
                <div class="task-actions">
                    <button class="task-complete-btn" onclick="toggleTaskComplete(${task.id})">
                        ${task.completed ? '↩️ Undo' : '✓ Complete'}
                    </button>
                    <button class="task-edit-btn" onclick="startEditTask(${task.id})">✏️ Edit</button>
                    <button class="task-delete-btn" onclick="deleteTask(${task.id})">🗑️ Delete</button>
                </div>
                
                <div class="task-inline-edit">
                    <input type="text" class="edit-task-title" value="${escapeHtml(task.title)}">
                    <button class="btn btn-primary" onclick="saveEditedTask(${task.id})">Save</button>
                    <button class="btn btn-secondary" onclick="cancelEditTask(${task.id})">Cancel</button>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Render upcoming tasks on dashboard
 */
function renderUpcomingTasks() {
    const container = document.getElementById('upcomingTasks');
    
    // Get next 5 pending tasks sorted by deadline
    const upcomingTasks = appData.tasks
        .filter(t => !t.completed)
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
        .slice(0, 5);

    if (upcomingTasks.length === 0) {
        container.innerHTML = '<p class="empty-state">No pending tasks. Great work!</p>';
        return;
    }

    container.innerHTML = upcomingTasks.map(task => {
        const daysLeft = getDaysUntilDeadline(task.deadline);
        return `
            <div class="task-item ${task.priority}-priority">
                <div class="task-header">
                    <h4 class="task-title">${escapeHtml(task.title)}</h4>
                    <span class="task-badge ${task.priority}">${task.priority.substring(0, 1).toUpperCase()}</span>
                </div>
                <div class="task-meta">
                    <span>📚 ${task.subject}</span>
                    <span>📅 ${task.deadline}</span>
                    <span>⏰ ${daysLeft} days left</span>
                </div>
            </div>
        `;
    }).join('');
}

// ============================================================
// 8. TIMETABLE MANAGEMENT
// ============================================================

/**
 * Add a new schedule to timetable
 */
function addSchedule(event) {
    event.preventDefault();

    const schedule = {
        id: Date.now(),
        day: document.getElementById('scheduleDay').value,
        subject: document.getElementById('scheduleSubject').value,
        startTime: document.getElementById('scheduleStartTime').value,
        endTime: document.getElementById('scheduleEndTime').value
    };

    // Validation
    if (!schedule.day || !schedule.subject || !schedule.startTime || !schedule.endTime) {
        alert('Please fill in all fields');
        return;
    }

    // Check time validity
    if (schedule.startTime >= schedule.endTime) {
        alert('End time must be after start time');
        return;
    }

    // Add to schedules array
    appData.schedules.push(schedule);

    // Reset form
    event.target.reset();

    // Save and update
    saveDataToLocalStorage();
    renderTimetable();

    alert('Schedule added successfully!');
}

/**
 * Remove a schedule from timetable
 * @param {number} scheduleId - ID of schedule to remove
 */
function removeSchedule(scheduleId) {
    appData.schedules = appData.schedules.filter(s => s.id !== scheduleId);
    saveDataToLocalStorage();
    renderTimetable();
}

/**
 * Render the weekly timetable
 */
function renderTimetable() {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    days.forEach(day => {
        const slotsContainer = document.querySelector(`[data-day="${day}"]`);
        
        // Get schedules for this day
        const daySchedules = appData.schedules.filter(s => s.day === day);

        if (daySchedules.length === 0) {
            slotsContainer.innerHTML = '<p class="empty-schedule">No schedules</p>';
            return;
        }

        // Sort by start time
        daySchedules.sort((a, b) => a.startTime.localeCompare(b.startTime));

        slotsContainer.innerHTML = daySchedules.map(schedule => `
            <div class="schedule-item">
                <div class="schedule-item-subject">${escapeHtml(schedule.subject)}</div>
                <div class="schedule-item-time">${schedule.startTime} - ${schedule.endTime}</div>
                <button type="button" class="remove-schedule" onclick="removeSchedule(${schedule.id})">Remove</button>
            </div>
        `).join('');
    });
}

// ============================================================
// 9. DAILY STUDY GOAL MANAGEMENT
// ============================================================

/**
 * Set daily study goal
 */
function setDailyGoal() {
    const hours = parseInt(document.getElementById('goalHours').value) || 0;
    const minutes = parseInt(document.getElementById('goalMinutes').value) || 0;

    // Validation
    if (hours < 0 || minutes < 0 || hours > 23 || minutes > 59) {
        alert('Please enter valid hours (0-23) and minutes (0-59)');
        return;
    }

    if (hours === 0 && minutes === 0) {
        alert('Please set a goal of at least 1 minute');
        return;
    }

    // Save goal
    appData.dailyGoal = { hours, minutes };
    
    // Reset studied time for new day
    const lastGoalDate = localStorage.getItem('lastGoalDate');
    const today = new Date().toDateString();
    
    if (lastGoalDate !== today) {
        appData.studiedTime = { hours: 0, minutes: 0 };
        localStorage.setItem('lastGoalDate', today);
    }

    saveDataToLocalStorage();
    updateGoalDisplay();

    alert('Daily goal set successfully!');
}

/**
 * Update goal display on dashboard
 */
function updateGoalDisplay() {
    const { hours, minutes } = appData.dailyGoal;
    document.getElementById('displayGoal').textContent = `${hours}h ${minutes}m`;
    
    // Calculate progress percentage
    const totalGoalMinutes = hours * 60 + minutes;
    const totalStudiedMinutes = appData.studiedTime.hours * 60 + appData.studiedTime.minutes;
    const percentage = totalGoalMinutes === 0 ? 0 : Math.min(100, (totalStudiedMinutes / totalGoalMinutes) * 100);
    
    // Update progress bar
    document.getElementById('goalProgress').style.width = percentage + '%';
    
    // Update studied time display
    const studiedHours = appData.studiedTime.hours;
    const studiedMinutes = appData.studiedTime.minutes;
    document.getElementById('studiedTime').textContent = `${studiedHours}h ${studiedMinutes}m`;
}

// ============================================================
// 10. STUDY TIMER
// ============================================================

/**
 * Start the study timer
 */
function startTimer() {
    const minutes = parseInt(document.getElementById('timerMinutes').value) || 25;

    if (minutes <= 0 || minutes > 180) {
        alert('Please enter a valid time (1-180 minutes)');
        return;
    }

    // Convert minutes to seconds
    appData.timerSeconds = minutes * 60;

    // Hide start button, show stop button
    document.getElementById('startTimerBtn').style.display = 'none';
    document.getElementById('stopTimerBtn').style.display = 'inline-block';

    // Disable input
    document.getElementById('timerMinutes').disabled = true;

    // Start timer interval
    appData.timerInterval = setInterval(updateTimer, 1000);

    console.log(`Timer started for ${minutes} minutes`);
}

/**
 * Stop the study timer
 */
function stopTimer() {
    if (appData.timerInterval) {
        clearInterval(appData.timerInterval);
        appData.timerInterval = null;
    }

    // Add studied time to daily total
    const minutes = Math.floor((appData.timerSeconds / 60) % 60);
    const hours = Math.floor(appData.timerSeconds / 3600);

    appData.studiedTime.hours += hours;
    appData.studiedTime.minutes += minutes;

    // Convert excess minutes to hours
    if (appData.studiedTime.minutes >= 60) {
        appData.studiedTime.hours += Math.floor(appData.studiedTime.minutes / 60);
        appData.studiedTime.minutes = appData.studiedTime.minutes % 60;
    }

    // Reset timer display
    appData.timerSeconds = 0;
    document.getElementById('timerDisplay').textContent = '00:00:00';

    // Show start button, hide stop button
    document.getElementById('startTimerBtn').style.display = 'inline-block';
    document.getElementById('stopTimerBtn').style.display = 'none';

    // Enable input
    document.getElementById('timerMinutes').disabled = false;

    // Save and update UI
    saveDataToLocalStorage();
    updateGoalDisplay();
    updateDashboardStats();

    alert('Good work! Study session added to your daily total.');
}

/**
 * Update timer display
 */
function updateTimer() {
    appData.timerSeconds--;

    if (appData.timerSeconds < 0) {
        stopTimer();
        return;
    }

    // Calculate hours, minutes, seconds
    const hours = Math.floor(appData.timerSeconds / 3600);
    const minutes = Math.floor((appData.timerSeconds % 3600) / 60);
    const seconds = appData.timerSeconds % 60;

    // Format display
    const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = timeString;
}

// ============================================================
// 11. PROGRESS TRACKING & REPORTS
// ============================================================

/**
 * Update and render progress report
 */
function updateProgressReport() {
    updateOverallProgress();
    updateSubjectProgress();
    updateStudyStreak();
    updateWeeklyStats();
    generateTaskReport();
}

/**
 * Update overall progress percentage
 */
function updateOverallProgress() {
    const totalTasks = appData.tasks.length;
    const completedTasks = appData.tasks.filter(t => t.completed).length;

    const percentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

    document.getElementById('overallPercentage').textContent = Math.round(percentage);
    document.getElementById('overallProgress').style.width = percentage + '%';
}

/**
 * Update subject-wise progress
 */
function updateSubjectProgress() {
    const container = document.getElementById('subjectProgress');

    if (appData.subjects.length === 0) {
        container.innerHTML = '<p class="empty-state">No subjects added yet.</p>';
        return;
    }

    const subjectProgressHTML = appData.subjects.map(subject => {
        const subjectTasks = appData.tasks.filter(t => t.subject === subject);
        const completedTasks = subjectTasks.filter(t => t.completed).length;
        const percentage = subjectTasks.length === 0 ? 0 : (completedTasks / subjectTasks.length) * 100;

        return `
            <div class="subject-progress-item">
                <div class="subject-progress-header">
                    <span class="subject-progress-name">${subject}</span>
                    <span class="subject-progress-percent">${Math.round(percentage)}%</span>
                </div>
                <div class="subject-progress-bar">
                    <div class="subject-progress-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = subjectProgressHTML;
}

/**
 * Update study streak
 */
function updateStudyStreak() {
    const completedTasks = appData.tasks.filter(t => t.completed);

    if (completedTasks.length === 0) {
        document.getElementById('streakDays').textContent = '0';
        document.getElementById('lastStudyDate').textContent = 'Never';
        return;
    }

    // Get last completed task date
    const lastTask = completedTasks.sort((a, b) => 
        new Date(b.dateCompleted) - new Date(a.dateCompleted)
    )[0];

    const lastDate = lastTask.dateCompleted || lastTask.dateCreated;
    document.getElementById('lastStudyDate').textContent = new Date(lastDate).toLocaleDateString();

    // Simple streak calculation (you can enhance this)
    document.getElementById('streakDays').textContent = completedTasks.length;
}

/**
 * Update weekly statistics
 */
function updateWeeklyStats() {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const weeklyTasks = appData.tasks.filter(t => {
        const taskDate = new Date(t.dateCreated);
        return taskDate >= weekAgo;
    });

    const weeklyCompletedTasks = weeklyTasks.filter(t => t.completed).length;

    document.getElementById('weekCompletedTasks').textContent = weeklyCompletedTasks;

    // Calculate study hours (from timer usage)
    const totalMinutes = appData.studiedTime.hours * 60 + appData.studiedTime.minutes;
    const hours = Math.floor(totalMinutes / 60);
    document.getElementById('weekStudyHours').textContent = `${hours}h`;

    // Average per day
    const avgDaily = (hours / 7).toFixed(1);
    document.getElementById('avgDaily').textContent = `${avgDaily}h`;
}

/**
 * Generate detailed task report
 */
function generateTaskReport() {
    const container = document.getElementById('taskReport');

    if (appData.tasks.length === 0) {
        container.innerHTML = '<p class="empty-state">No tasks to report.</p>';
        return;
    }

    // Create table
    const table = document.createElement('table');
    table.className = 'report-table';

    // Header row
    const headerRow = document.createElement('tr');
    headerRow.innerHTML = `
        <th>Task</th>
        <th>Subject</th>
        <th>Deadline</th>
        <th>Status</th>
        <th>Priority</th>
    `;
    table.appendChild(headerRow);

    // Data rows
    appData.tasks
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
        .forEach(task => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${escapeHtml(task.title)}</td>
                <td>${task.subject}</td>
                <td>${task.deadline}</td>
                <td>${task.completed ? '✓ Completed' : '⏳ Pending'}</td>
                <td>${task.priority.toUpperCase()}</td>
            `;
            table.appendChild(row);
        });

    container.innerHTML = '';
    container.appendChild(table);
}

// ============================================================
// 12. DASHBOARD STATISTICS
// ============================================================

/**
 * Update dashboard statistics
 */
function updateDashboardStats() {
    const totalTasks = appData.tasks.length;
    const completedTasks = appData.tasks.filter(t => t.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    document.getElementById('totalTasks').textContent = totalTasks;
    document.getElementById('completedTasks').textContent = completedTasks;
    document.getElementById('pendingTasks').textContent = pendingTasks;

    // Update goal display
    updateGoalDisplay();

    // Update upcoming tasks
    renderUpcomingTasks();
}

// ============================================================
// 13. MOTIVATIONAL QUOTE SYSTEM
// ============================================================

/**
 * Display a random motivational quote
 */
function displayRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    
    const quoteText = document.getElementById('quoteText');
    quoteText.textContent = `"${quote}"`;
}

// ============================================================
// 14. STUDY REMINDER POPUP
// ============================================================

/**
 * Show study reminder popup
 */
function showStudyReminder() {
    const popup = document.getElementById('reminderPopup');
    
    // Only show if there are pending tasks
    if (appData.tasks.filter(t => !t.completed).length > 0) {
        popup.classList.remove('hidden');
    }
}

/**
 * Dismiss reminder popup
 */
function dismissReminder() {
    const popup = document.getElementById('reminderPopup');
    popup.classList.add('hidden');
}

// ============================================================
// 15. UTILITY FUNCTIONS
// ============================================================

/**
 * Calculate days until deadline
 * @param {string} deadline - Deadline date in YYYY-MM-DD format
 * @returns {number} Number of days until deadline
 */
function getDaysUntilDeadline(deadline) {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    deadlineDate.setHours(0, 0, 0, 0);

    const timeDiff = deadlineDate - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 3600 * 24));

    return daysLeft;
}

/**
 * Display current date on dashboard
 */
function displayCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    
    const dateElement = document.querySelector('#dashboard .section-header p');
    if (dateElement) {
        dateElement.textContent = today;
    }
}

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================
// 16. LOCAL STORAGE MANAGEMENT
// ============================================================

/**
 * Save all application data to localStorage
 */
function saveDataToLocalStorage() {
    try {
        const dataToSave = {
            tasks: appData.tasks,
            subjects: appData.subjects,
            schedules: appData.schedules,
            dailyGoal: appData.dailyGoal,
            studiedTime: appData.studiedTime
        };

        localStorage.setItem('smartStudyPlannerData', JSON.stringify(dataToSave));
        console.log('Data saved to localStorage');
    } catch (error) {
        console.error('Error saving data to localStorage:', error);
        alert('Failed to save data. Your changes might not persist.');
    }
}

/**
 * Load all application data from localStorage
 */
function loadDataFromLocalStorage() {
    try {
        const savedData = localStorage.getItem('smartStudyPlannerData');

        if (savedData) {
            const parsedData = JSON.parse(savedData);

            appData.tasks = parsedData.tasks || [];
            appData.subjects = parsedData.subjects || [];
            appData.schedules = parsedData.schedules || [];
            appData.dailyGoal = parsedData.dailyGoal || { hours: 0, minutes: 0 };
            appData.studiedTime = parsedData.studiedTime || { hours: 0, minutes: 0 };

            console.log('Data loaded from localStorage');
        }
    } catch (error) {
        console.error('Error loading data from localStorage:', error);
        alert('Failed to load saved data. Starting fresh.');
    }
}

/**
 * Clear all data from application and localStorage
 */
function clearAllData() {
    if (confirm('Are you sure you want to delete ALL data? This action cannot be undone!')) {
        // Reset app data
        appData.tasks = [];
        appData.subjects = [];
        appData.schedules = [];
        appData.dailyGoal = { hours: 0, minutes: 0 };
        appData.studiedTime = { hours: 0, minutes: 0 };

        // Clear localStorage
        localStorage.removeItem('smartStudyPlannerData');
        localStorage.removeItem('lastGoalDate');

        // Refresh UI
        location.reload();

        alert('All data has been cleared!');
    }
}

// ============================================================
// 17. INITIAL UI UPDATES
// ============================================================

/**
 * Note: This is just documentation. The actual initialization
 * happens in the DOMContentLoaded event listener above.
 *
 * Initialization sequence:
 * 1. Load data from localStorage
 * 2. Set up dark mode
 * 3. Render initial UI components
 * 4. Setup event listeners
 * 5. Display date and quote
 * 6. Show study reminder
 */

// ============================================================
// END OF SMART STUDY PLANNER JAVASCRIPT
// ============================================================

const API_URL = 'http://localhost:8000';

// --- Auth Logic ---

// Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const studentId = document.getElementById('studentId').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    student_id: parseInt(studentId),
                    password: password
                })
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('student', JSON.stringify(data));
                window.location.href = 'dashboard.html';
            } else {
                const err = await response.json();
                alert(err.detail || 'Login failed');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Login error');
        }
    });
}

// Signup Form
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const studentData = {
            student_id: parseInt(document.getElementById('newStudentId').value),
            name: document.getElementById('name').value,
            password: document.getElementById('newPassword').value,
            age: parseInt(document.getElementById('age').value),
            branch: document.getElementById('branch').value,
            year: parseInt(document.getElementById('year').value),
            cgpa: parseFloat(document.getElementById('cgpa').value),
            skills: document.getElementById('skills').value,
            interest_area: document.getElementById('interest').value
        };

        try {
            const response = await fetch(`${API_URL}/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData)
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('student', JSON.stringify(data));
                alert('Signup successful! Redirecting...');
                window.location.href = 'dashboard.html';
            } else {
                const err = await response.json();
                alert(err.detail || 'Signup failed');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Signup error');
        }
    });
}

// --- Dashboard Logic ---
if (window.location.pathname.endsWith('dashboard.html')) {
    const studentStr = localStorage.getItem('student');
    if (!studentStr) {
        window.location.href = 'index.html';
    } else {
        const student = JSON.parse(studentStr);
        loadDashboard(student);
    }

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('student');
        window.location.href = 'index.html';
    });
}

async function loadDashboard(student) {
    // Refresh data from server
    try {
        const response = await fetch(`${API_URL}/students/${student.student_id}`);
        if (response.ok) {
            student = await response.json();
            localStorage.setItem('student', JSON.stringify(student));
        }
    } catch (e) {
        console.log("Could not refresh data, using cached");
    }

    // Populate Profile
    document.getElementById('dispId').textContent = student.student_id;
    document.getElementById('dispBranch').textContent = student.branch;
    document.getElementById('dispYear').textContent = student.year;
    document.getElementById('dispCgpa').textContent = student.cgpa;
    document.getElementById('dispSkills').textContent = student.skills;
    document.getElementById('dispInterest').textContent = student.interest_area;

    // Populate Recommendation
    document.getElementById('recCourse').textContent = student.recommended_course;
    document.getElementById('recReason').textContent = student.interest_area;

    // Handle Enrollment
    const enrollBtn = document.getElementById('enrollBtn');
    const enrollSection = document.getElementById('enrollSection');
    const enrolledStatus = document.getElementById('enrolledStatus');

    if (student.is_enrolled) {
        enrollSection.classList.add('hidden');
        enrolledStatus.classList.remove('hidden');
    } else {
        enrollBtn.addEventListener('click', async () => {
            try {
                const res = await fetch(`${API_URL}/enroll/${student.student_id}`, {
                    method: 'POST'
                });
                if (res.ok) {
                    student.is_enrolled = true;
                    localStorage.setItem('student', JSON.stringify(student));
                    // Redirect to analytics after enrollment
                    window.location.href = 'analytics.html';
                } else {
                    alert('Enrollment failed');
                }
            } catch (error) {
                console.error('Enrollment error:', error);
            }
        });
    }
}

// --- Analytics Page Logic ---
let timerInterval;
let secondsElapsed = 0;

if (window.location.pathname.endsWith('analytics.html')) {
    const studentStr = localStorage.getItem('student');
    if (!studentStr) {
        window.location.href = 'index.html';
    } else {
        const student = JSON.parse(studentStr);
        loadAnalytics(student);
    }

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('student');
        if (timerInterval) clearInterval(timerInterval);
        window.location.href = 'index.html';
    });
}

async function loadAnalytics(student) {
    // Refresh data from server
    try {
        const response = await fetch(`${API_URL}/students/${student.student_id}`);
        if (response.ok) {
            student = await response.json();
            localStorage.setItem('student', JSON.stringify(student));
        }
    } catch (e) {
        console.log("Could not refresh data, using cached");
    }

    // Initialize timer with existing hours
    secondsElapsed = Math.floor(student.hours_spent * 3600);

    // Update stats
    const codePercent = Math.round((student.code_solved / student.total_code_problems) * 100);
    const mcqPercent = Math.round((student.mcq_solved / student.total_mcqs) * 100);

    document.getElementById('codeSolved').textContent = student.code_solved;
    document.getElementById('codeTotal').textContent = student.total_code_problems;
    document.getElementById('codePercent').textContent = codePercent;
    document.getElementById('codeProgress').style.width = codePercent + '%';

    document.getElementById('mcqSolved').textContent = student.mcq_solved;
    document.getElementById('mcqTotal').textContent = student.total_mcqs;
    document.getElementById('mcqPercent').textContent = mcqPercent;
    document.getElementById('mcqProgress').style.width = mcqPercent + '%';

    document.getElementById('hoursDisplay').textContent = student.hours_spent.toFixed(1);
    document.getElementById('overallCodeSolved').textContent = student.code_solved;
    document.getElementById('overallMcqSolved').textContent = student.mcq_solved;

    // Create Charts
    createCodeChart(student);
    createMcqChart(student);
    createHoursChart(student);
    createOverallChart(student);

    // Start timer
    startTimer(student.student_id);
}

function startTimer(studentId) {
    const timerDisplay = document.getElementById('timerDisplay');

    // Initial display
    if (timerDisplay) updateTimerDisplay(timerDisplay);

    timerInterval = setInterval(() => {
        secondsElapsed++;
        if (timerDisplay) updateTimerDisplay(timerDisplay);

        // Send update to server every 10 seconds
        if (secondsElapsed % 10 === 0) {
            updateServerTime(studentId, 10);
        }
    }, 1000);
}

function updateTimerDisplay(element) {
    const hrs = Math.floor(secondsElapsed / 3600);
    const mins = Math.floor((secondsElapsed % 3600) / 60);
    const secs = secondsElapsed % 60;
    element.textContent = `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function pad(num) {
    return num.toString().padStart(2, '0');
}

async function updateServerTime(studentId, seconds) {
    try {
        const res = await fetch(`${API_URL}/update_time`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ student_id: studentId, seconds_added: seconds })
        });
        if (res.ok) {
            const data = await res.json();
            // Update hours display and chart
            const hoursDisplay = document.getElementById('hoursDisplay');
            if (hoursDisplay) hoursDisplay.textContent = data.hours_spent.toFixed(1);

            if (window.hoursChartInstance) {
                window.hoursChartInstance.data.datasets[0].data[0] = data.hours_spent;
                window.hoursChartInstance.update();
            }
        }
    } catch (error) {
        console.error('Error updating time:', error);
    }
}

function createCodeChart(student) {
    const ctx = document.getElementById('codeChart');
    if (!ctx) return;

    new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['Solved', 'Remaining'],
            datasets: [{
                data: [student.code_solved, student.total_code_problems - student.code_solved],
                backgroundColor: ['#8b5cf6', '#e9d5ff'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

function createMcqChart(student) {
    const ctx = document.getElementById('mcqChart');
    if (!ctx) return;

    new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['Solved', 'Remaining'],
            datasets: [{
                data: [student.mcq_solved, student.total_mcqs - student.mcq_solved],
                backgroundColor: ['#10b981', '#d1fae5'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

function createHoursChart(student) {
    const ctx = document.getElementById('hoursChart');
    if (!ctx) return;

    window.hoursChartInstance = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Hours Spent'],
            datasets: [{
                label: 'Hours',
                data: [student.hours_spent],
                backgroundColor: '#f59e0b',
                borderRadius: 8,
                barThickness: 60
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { color: '#f3f4f6' }
                },
                y: {
                    grid: { display: false }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function createOverallChart(student) {
    const ctx = document.getElementById('overallChart');
    if (!ctx) return;

    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Code Problems', 'MCQ Assessment'],
            datasets: [{
                label: 'Solved',
                data: [student.code_solved, student.mcq_solved],
                backgroundColor: ['#8b5cf6', '#10b981'],
                borderRadius: 8,
                barThickness: 60
            }, {
                label: 'Remaining',
                data: [
                    student.total_code_problems - student.code_solved,
                    student.total_mcqs - student.mcq_solved
                ],
                backgroundColor: ['#e9d5ff', '#d1fae5'],
                borderRadius: 8,
                barThickness: 60
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                x: {
                    stacked: true,
                    grid: { display: false }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    grid: { color: '#f3f4f6' }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

// --- Home Page Logic ---
if (window.location.pathname.endsWith('home.html')) {
    loadStudents();
}

async function loadStudents() {
    try {
        const response = await fetch(`${API_URL}/students/`);
        const students = await response.json();

        const tbody = document.querySelector('#studentsTable tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        students.forEach(student => {
            const tr = document.createElement('tr');

            let recClass = '';
            if (student.recommended_course === 'Python') recClass = 'tag-python';
            else if (student.recommended_course === 'Java') recClass = 'tag-java';
            else recClass = 'tag-c';

            tr.innerHTML = `
                <td>${student.student_id}</td>
                <td>${student.name}</td>
                <td>${student.branch}</td>
                <td>${student.year}</td>
                <td>${student.cgpa}</td>
                <td>${student.skills}</td>
                <td>${student.interest_area}</td>
                <td><span class="recommendation-tag ${recClass}">${student.recommended_course}</span></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Error loading students:', error);
    }
}

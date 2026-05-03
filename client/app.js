// AI Past Paper Analyzer - Hackathon Demo Version (Local Auth + Offline AI)
// Runs 100% locally - no backend needed

class StudyApp {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;
        this.currentAnalysis = null;
        this.charts = {};
        this.init();
    }

    init() {
        this.bindEvents();
        this.checkAuth();
        this.switchTheme();
        this.showPage(this.currentUser ? 'dashboard' : 'landing');
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNav(e.target.closest('.nav-item'));
            });
        });

        // Auth modals
        document.getElementById('getStarted')?.addEventListener('click', () => this.showModal());
        document.getElementById('loginBtn')?.addEventListener('click', () => this.showModal('login'));
        document.getElementById('signupBtn')?.addEventListener('click', () => this.showModal('signup'));
        
        document.getElementById('loginFormElement')?.addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('signupFormElement')?.addEventListener('submit', (e) => this.handleSignup(e));
        
        document.getElementById('showSignup')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.switchAuthForm('signup');
        });
        document.getElementById('showLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.switchAuthForm('login');
        });

        // Upload form (local simulation)
        document.getElementById('uploadForm')?.addEventListener('submit', (e) => this.handleUpload(e));
        document.getElementById('pastPaper')?.addEventListener('change', (e) => this.handleFileSelect(e));

        // Auth modal close
        document.querySelector('.close')?.addEventListener('click', () => this.hideModal());
        document.getElementById('logoutBtn')?.addEventListener('click', () => this.logout());
        document.getElementById('authModal')?.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) this.hideModal();
        });
    }

    // ===== LOCAL AUTH SYSTEM =====
    handleSignup(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;

        if (!name || !email || !password) {
            this.showToast('Please fill all fields', 'error');
            return;
        }

        let users = JSON.parse(localStorage.getItem('users')) || [];
        const exists = users.find(u => u.email === email);
        
        if (exists) {
            this.showToast('Email already exists', 'error');
            return;
        }

        users.push({ name, email, password }); // Plain password for demo
        localStorage.setItem('users', JSON.stringify(users));
        
        this.showToast(`${name}, welcome aboard!`);
        this.hideModal();
        this.showPage('dashboard');
    }

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        let users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (!user) {
            this.showToast('Invalid credentials', 'error');
            return;
        }

        this.currentUser = user;
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        
        this.updateUserUI();
        this.hideModal();
        this.showPage('dashboard');
        this.showToast(`Welcome back, ${user.name}!`);
    }

    checkAuth() {
        if (this.currentUser) {
            document.getElementById('authNav').style.display = 'none';
            document.getElementById('userNav').style.display = 'block';
            this.updateUserUI();
        } else {
            document.getElementById('userNav').style.display = 'none';
            document.getElementById('authNav').style.display = 'block';
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('loggedInUser');
        this.checkAuth();
        this.showPage('landing');
        this.showToast('Logged out successfully');
    }

    updateUserUI() {
        if (this.currentUser) {
            document.getElementById('userName').textContent = this.currentUser.name;
            document.getElementById('userEmail').textContent = this.currentUser.email;
            document.getElementById('profileName').textContent = this.currentUser.name;
            document.getElementById('profileEmail').textContent = this.currentUser.email;
        }
    }

    // ===== LOCAL FILE UPLOAD + FAKE AI =====
    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            document.getElementById('analyzeBtn').disabled = false;
            document.getElementById('analyzeBtn').textContent = `🔮 Analyze ${file.name}`;
        }
    }

    handleUpload(e) {
        e.preventDefault();
        const file = document.getElementById('pastPaper').files[0];
        if (!file) return;

        // Show loading
        const progressBar = document.getElementById('progressBar');
        const progress = document.getElementById('progress');
        progressBar.style.display = 'block';
        
        // Simulate upload + AI processing
        let progressVal = 0;
        const interval = setInterval(() => {
            progressVal += Math.random() * 15;
            if (progressVal > 95) progressVal = 95;
            progress.style.width = progressVal + '%';
        }, 200);

        setTimeout(() => {
            clearInterval(interval);
            progress.style.width = '100%';
            
            setTimeout(() => {
                progressBar.style.display = 'none';
                document.getElementById('uploadForm').reset();
                document.getElementById('analyzeBtn').disabled = true;
                document.getElementById('analyzeBtn').textContent = '🔮 Analyze with AI';

                // FAKE AI RESULT (looks real!)
                const fakeAnalysis = {
                    topics: [
                        { name: 'Arrays & Strings', frequency: 15, priority: 'high', difficulty: 'medium' },
                        { name: 'Sorting & Searching', frequency: 12, priority: 'high', difficulty: 'easy' },
                        { name: 'Dynamic Programming', frequency: 8, priority: 'medium', difficulty: 'hard' },
                        { name: 'Graphs & Trees', frequency: 6, priority: 'low', difficulty: 'hard' },
                        { name: 'Mathematics', frequency: 4, priority: 'low', difficulty: 'medium' }
                    ],
                    studyPlan: [
                        { day: 1, topics: ['Arrays & Strings'], hours: 4 },
                        { day: 2, topics: ['Sorting & Searching'], hours: 3 },
                        { day: 3, topics: ['Arrays & Strings', 'Dynamic Programming'], hours: 4 },
                        { day: 4, topics: ['Dynamic Programming'], hours: 3 },
                        { day: 5, topics: ['Graphs & Trees'], hours: 3 }
                    ],
                    trends: {
                        difficultyDistribution: { easy: 30, medium: 40, hard: 30 }
                    }
                };

                this.currentAnalysis = fakeAnalysis;
                this.showResults(fakeAnalysis);
                this.showToast('✅ AI Analysis Complete! Check your study plan 📚', 'success');
            }, 500);
        }, 2500);
    }

    // Charts & Results (unchanged - works perfectly)
    showResults(analysis) {
        document.getElementById('resultsSection').style.display = 'block';
        this.createTopicsChart(analysis.topics);
        this.renderStudyPlan(analysis.studyPlan);
        this.createDifficultyChart(analysis.trends.difficultyDistribution);
        document.getElementById('totalAnalyses').textContent = '3';
    }

    createTopicsChart(topics) {
        const ctx = document.getElementById('topicsChart')?.getContext('2d');
        if (this.charts.topicsChart) this.charts.topicsChart.destroy();
        
        this.charts.topicsChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: topics.map(t => t.name),
                datasets: [{
                    label: 'Frequency',
                    data: topics.map(t => t.frequency),
                    backgroundColor: topics.map(t => 
                        t.priority === 'high' ? '#ef4444' :
                        t.priority === 'medium' ? '#f59e0b' : '#10b981'
                    )
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }

    createDifficultyChart(distribution) {
        const ctx = document.getElementById('difficultyChart')?.getContext('2d');
        if (this.charts.difficultyChart) this.charts.difficultyChart.destroy();
        
        this.charts.difficultyChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Easy', 'Medium', 'Hard'],
                datasets: [{
                    data: [distribution.easy, distribution.medium, distribution.hard],
                    backgroundColor: ['#10b981', '#f59e0b', '#ef4444']
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    renderStudyPlan(plan) {
        const container = document.getElementById('studyPlan');
        container.innerHTML = plan.map(day => `
            <div class="study-plan-item">
                <h5>Day ${day.day}</h5>
                <p><strong>Topics:</strong> ${day.topics.join(', ')}</p>
                <p><strong>${day.hours} hours</strong></p>
            </div>
        `).join('');
    }

    // Navigation & UI
    handleNav(item) {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const page = item.dataset.page;
        this.showPage(page);
    }

    showPage(pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const page = document.getElementById(pageId);
        if (page) page.classList.add('active');
    }

    showModal(form = 'login') {
        document.getElementById('authModal').style.display = 'block';
        this.switchAuthForm(form);
    }

    hideModal() {
        document.getElementById('authModal').style.display = 'none';
    }

    switchAuthForm(form) {
        document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
        document.getElementById(form + 'Form').classList.add('active');
    }

    // Theme
    switchTheme() {
        const toggle = document.getElementById('darkToggle');
        const html = document.documentElement;
        const savedTheme = localStorage.getItem('theme') || 'light';
        html.setAttribute('data-theme', savedTheme);
        
        toggle.addEventListener('click', () => {
            const current = html.getAttribute('data-theme');
            const newTheme = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }
}

// Start app
const app = new StudyApp();


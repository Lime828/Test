// Admin Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme from main script
    initTheme();
    
    // Additional admin dashboard specific functionality
    initializeAdminDashboard();
});

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const moonIcon = '<i class="fas fa-moon"></i>';
    const sunIcon = '<i class="fas fa-sun"></i>';

    // Check for saved theme preference or respect OS preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = sunIcon;
    } else {
        body.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = moonIcon;
    }

    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            body.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = moonIcon;
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = sunIcon;
            localStorage.setItem('theme', 'dark');
        }
    });
}

function initializeAdminDashboard() {
    // Add event listeners for dashboard navigation
    const navLinks = document.querySelectorAll('.dashboard-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // In a real implementation, load the corresponding content
            const page = this.getAttribute('href');
            console.log(`Navigating to ${page}`);
        });
    });

    // Status badge styling
    const statusElements = document.querySelectorAll('.status');
    statusElements.forEach(status => {
        const statusText = status.textContent.toLowerCase();
        status.classList.add(statusText);
    });

    // Chart placeholder - in a real app, integrate with Chart.js or similar
    initializeCharts();
}

function initializeCharts() {
    // Placeholder for chart initialization
    console.log('Initializing charts...');
    
    // Simulate loading chart data
    setTimeout(() => {
        console.log('Charts loaded successfully');
    }, 1000);
}
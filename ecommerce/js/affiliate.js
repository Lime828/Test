// Affiliate Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme from main script
    initTheme();
    
    // Additional affiliate dashboard specific functionality
    initializeAffiliateDashboard();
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

function initializeAffiliateDashboard() {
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

    // Copy affiliate link functionality
    const copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const linkToCopy = this.getAttribute('data-link');
            
            navigator.clipboard.writeText(linkToCopy).then(function() {
                // Show feedback to user
                const originalText = button.textContent;
                button.textContent = 'Copied!';
                
                setTimeout(() => {
                    button.textContent = originalText;
                }, 2000);
                
                console.log('Affiliate link copied to clipboard:', linkToCopy);
            }).catch(err => {
                console.error('Failed to copy link: ', err);
                alert('Failed to copy link. Please try again.');
            });
        });
    });

    // Status badge styling
    const statusElements = document.querySelectorAll('.status');
    statusElements.forEach(status => {
        const statusText = status.textContent.toLowerCase();
        status.classList.add(statusText);
    });
}
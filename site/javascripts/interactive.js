/**
 * StrataRouter Documentation - Interactive Elements
 * Enhances user experience with modern interactions
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        initCodePlaygrounds();
        enhanceCopyButtons();
        initCollapsibles();
        initTooltips();
        initSmoothScroll();
        initMetricsAnimation();
        initVersionSelector();
        trackPageViews();
    }

    /**
     * Code Playground - Interactive code examples with multiple tabs
     */
    function initCodePlaygrounds() {
        const playgrounds = document.querySelectorAll('.code-playground');
        
        playgrounds.forEach(playground => {
            const tabs = playground.querySelectorAll('.code-playground-tab');
            const contents = playground.querySelectorAll('.code-playground-content > div');
            
            tabs.forEach((tab, index) => {
                tab.addEventListener('click', function() {
                    // Remove active from all tabs and contents
                    tabs.forEach(t => t.classList.remove('active'));
                    contents.forEach(c => c.style.display = 'none');
                    
                    // Add active to clicked tab and show content
                    this.classList.add('active');
                    if (contents[index]) {
                        contents[index].style.display = 'block';
                    }
                });
            });
            
            // Show first tab by default
            if (tabs.length > 0 && contents.length > 0) {
                tabs[0].classList.add('active');
                contents[0].style.display = 'block';
            }
        });
    }

    /**
     * Enhanced Copy Buttons - Better feedback
     */
    function enhanceCopyButtons() {
        const copyButtons = document.querySelectorAll('.md-clipboard');
        
        copyButtons.forEach(button => {
            const originalText = button.getAttribute('data-clipboard-text') || 'Copy';
            
            button.addEventListener('click', function() {
                // Add copied class for visual feedback
                this.classList.add('copied');
                
                // Change button text temporarily
                const originalHTML = this.innerHTML;
                this.innerHTML = '✓ Copied!';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    this.classList.remove('copied');
                    this.innerHTML = originalHTML;
                }, 2000);
                
                // Track analytics
                trackEvent('code_copy', {
                    page: window.location.pathname
                });
            });
        });
    }

    /**
     * Collapsible Sections - Expandable content
     */
    function initCollapsibles() {
        const collapsibles = document.querySelectorAll('.collapsible-header');
        
        collapsibles.forEach(header => {
            header.addEventListener('click', function() {
                const collapsible = this.parentElement;
                const isOpen = collapsible.classList.contains('open');
                
                // Close all other collapsibles in the same group
                const group = this.closest('.collapsible-group');
                if (group) {
                    group.querySelectorAll('.collapsible.open').forEach(c => {
                        if (c !== collapsible) {
                            c.classList.remove('open');
                        }
                    });
                }
                
                // Toggle current collapsible
                collapsible.classList.toggle('open');
                
                // Track analytics
                trackEvent('collapsible_toggle', {
                    action: isOpen ? 'close' : 'open',
                    section: this.textContent.trim()
                });
            });
        });
    }

    /**
     * Tooltips - Hover information
     */
    function initTooltips() {
        const tooltips = document.querySelectorAll('[data-tooltip]');
        
        tooltips.forEach(element => {
            element.addEventListener('mouseenter', function() {
                // Tooltips are CSS-based, just track usage
                trackEvent('tooltip_view', {
                    text: this.getAttribute('data-tooltip')
                });
            });
        });
    }

    /**
     * Smooth Scroll - Better anchor navigation
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update URL without jumping
                    history.pushState(null, null, targetId);
                    
                    // Track navigation
                    trackEvent('anchor_click', {
                        target: targetId
                    });
                }
            });
        });
    }

    /**
     * Metrics Animation - Animate numbers on scroll
     */
    function initMetricsAnimation() {
        const metrics = document.querySelectorAll('.metric-value');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    animateNumber(entry.target);
                    entry.target.classList.add('animated');
                }
            });
        }, { threshold: 0.5 });
        
        metrics.forEach(metric => observer.observe(metric));
    }

    /**
     * Animate a number from 0 to its value
     */
    function animateNumber(element) {
        const text = element.textContent;
        const number = parseFloat(text.replace(/[^0-9.]/g, ''));
        
        if (isNaN(number)) return;
        
        const suffix = text.replace(/[0-9.]/g, '');
        const duration = 1000;
        const steps = 30;
        const stepDuration = duration / steps;
        const increment = number / steps;
        
        let current = 0;
        let step = 0;
        
        const timer = setInterval(() => {
            step++;
            current += increment;
            
            if (step >= steps) {
                current = number;
                clearInterval(timer);
            }
            
            element.textContent = current.toFixed(1) + suffix;
        }, stepDuration);
    }

    /**
     * Version Selector - Switch between documentation versions
     */
    function initVersionSelector() {
        const selector = document.querySelector('.version-selector select');
        
        if (selector) {
            selector.addEventListener('change', function() {
                const version = this.value;
                const currentPath = window.location.pathname;
                
                // Construct new URL with version
                const newURL = constructVersionURL(currentPath, version);
                
                // Track version change
                trackEvent('version_change', {
                    from: getCurrentVersion(),
                    to: version
                });
                
                // Navigate to new version
                window.location.href = newURL;
            });
        }
    }

    /**
     * Track Page Views
     */
    function trackPageViews() {
        // Track with Google Analytics if available
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_view', {
                page_title: document.title,
                page_location: window.location.href,
                page_path: window.location.pathname
            });
        }
        
        // Track scroll depth
        let maxScroll = 0;
        window.addEventListener('scroll', debounce(() => {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                
                // Track milestones
                if (maxScroll >= 25 && maxScroll < 26) trackEvent('scroll_depth', { percent: 25 });
                if (maxScroll >= 50 && maxScroll < 51) trackEvent('scroll_depth', { percent: 50 });
                if (maxScroll >= 75 && maxScroll < 76) trackEvent('scroll_depth', { percent: 75 });
                if (maxScroll >= 90) trackEvent('scroll_depth', { percent: 100 });
            }
        }, 100));
        
        // Track time on page
        const startTime = Date.now();
        window.addEventListener('beforeunload', () => {
            const timeOnPage = Math.round((Date.now() - startTime) / 1000);
            trackEvent('time_on_page', {
                seconds: timeOnPage,
                page: window.location.pathname
            });
        });
    }

    /**
     * Helper: Track analytics event
     */
    function trackEvent(eventName, params = {}) {
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, params);
        }
        
        // Also log to console in development
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log('📊 Analytics:', eventName, params);
        }
    }

    /**
     * Helper: Debounce function
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Helper: Get current version from URL
     */
    function getCurrentVersion() {
        const match = window.location.pathname.match(/\/v([0-9.]+)\//);
        return match ? match[1] : 'stable';
    }

    /**
     * Helper: Construct version URL
     */
    function constructVersionURL(currentPath, newVersion) {
        if (newVersion === 'stable') {
            return currentPath.replace(/\/v[0-9.]+\//, '/');
        } else {
            return currentPath.replace(/\/v[0-9.]+\//, `/v${newVersion}/`);
        }
    }

    /**
     * Code Execution Playground (Future Enhancement)
     * Allows users to run code examples in the browser
     */
    function initCodeExecution() {
        const runButtons = document.querySelectorAll('.code-playground-run');
        
        runButtons.forEach(button => {
            button.addEventListener('click', function() {
                const playground = this.closest('.code-playground');
                const codeBlock = playground.querySelector('pre code');
                
                if (codeBlock) {
                    const code = codeBlock.textContent;
                    
                    // Execute code (would need Pyodide for Python)
                    executeCode(code).then(output => {
                        displayOutput(playground, output);
                    }).catch(error => {
                        displayError(playground, error);
                    });
                    
                    trackEvent('code_execution', {
                        page: window.location.pathname
                    });
                }
            });
        });
    }

    /**
     * Helper: Execute Python code (requires Pyodide)
     */
    async function executeCode(code) {
        // This would require loading Pyodide
        // For now, just return a placeholder
        return 'Code execution will be available soon!';
    }

    /**
     * Helper: Display code output
     */
    function displayOutput(playground, output) {
        let outputDiv = playground.querySelector('.code-output');
        
        if (!outputDiv) {
            outputDiv = document.createElement('div');
            outputDiv.className = 'code-output';
            playground.appendChild(outputDiv);
        }
        
        outputDiv.innerHTML = `
            <div class="output-header">Output:</div>
            <pre><code>${escapeHtml(output)}</code></pre>
        `;
    }

    /**
     * Helper: Display code error
     */
    function displayError(playground, error) {
        let outputDiv = playground.querySelector('.code-output');
        
        if (!outputDiv) {
            outputDiv = document.createElement('div');
            outputDiv.className = 'code-output error';
            playground.appendChild(outputDiv);
        }
        
        outputDiv.innerHTML = `
            <div class="output-header error">Error:</div>
            <pre><code>${escapeHtml(error.toString())}</code></pre>
        `;
    }

    /**
     * Helper: Escape HTML
     */
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

})();

/**
 * Tree Navigation JavaScript
 * Enhanced tree-style navigation with smooth interactions
 * Built by Inteleion Labs
 */

(function() {
  'use strict';

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTreeNavigation);
  } else {
    initTreeNavigation();
  }

  function initTreeNavigation() {
    enhanceNavigationTree();
    addExpandCollapseControls();
    implementKeyboardNavigation();
    addBreadcrumbs();
    enhanceSearch();
    addProgressIndicator();
    implementSmoothScrolling();
  }

  /**
   * Enhance the navigation tree structure
   */
  function enhanceNavigationTree() {
    const navItems = document.querySelectorAll('.md-nav__item--nested');
    
    navItems.forEach(item => {
      const link = item.querySelector('.md-nav__link');
      if (!link) return;

      // Add toggle functionality
      link.addEventListener('click', (e) => {
        if (!link.getAttribute('href') || link.getAttribute('href') === '#') {
          e.preventDefault();
          toggleSection(item);
        }
      });

      // Add ARIA attributes
      link.setAttribute('aria-expanded', item.classList.contains('md-nav__item--active'));
      
      // Store initial state
      if (!item.classList.contains('md-nav__item--active')) {
        const subNav = item.querySelector('.md-nav');
        if (subNav) {
          subNav.style.display = 'none';
        }
      }
    });
  }

  /**
   * Toggle section open/closed
   */
  function toggleSection(item) {
    const isActive = item.classList.contains('md-nav__item--active');
    const subNav = item.querySelector('.md-nav');
    const link = item.querySelector('.md-nav__link');

    if (isActive) {
      // Collapse
      item.classList.remove('md-nav__item--active');
      if (link) link.setAttribute('aria-expanded', 'false');
      if (subNav) {
        subNav.style.maxHeight = subNav.scrollHeight + 'px';
        requestAnimationFrame(() => {
          subNav.style.maxHeight = '0';
          subNav.style.opacity = '0';
        });
        setTimeout(() => {
          subNav.style.display = 'none';
        }, 200);
      }
    } else {
      // Expand
      item.classList.add('md-nav__item--active');
      if (link) link.setAttribute('aria-expanded', 'true');
      if (subNav) {
        subNav.style.display = 'block';
        subNav.style.maxHeight = '0';
        subNav.style.opacity = '0';
        requestAnimationFrame(() => {
          subNav.style.maxHeight = subNav.scrollHeight + 'px';
          subNav.style.opacity = '1';
        });
        setTimeout(() => {
          subNav.style.maxHeight = 'none';
        }, 200);
      }
    }
  }

  /**
   * Add expand/collapse all controls
   */
  function addExpandCollapseControls() {
    const primaryNav = document.querySelector('.md-nav--primary');
    if (!primaryNav) return;

    const controlsDiv = document.createElement('div');
    controlsDiv.className = 'md-nav__controls';
    controlsDiv.innerHTML = `
      <button class="md-nav__control-btn" data-action="expand-all" aria-label="Expand all sections">
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path fill="currentColor" d="M7,10L12,15L17,10H7Z" />
        </svg>
        Expand All
      </button>
      <button class="md-nav__control-btn" data-action="collapse-all" aria-label="Collapse all sections">
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path fill="currentColor" d="M7,15L12,10L17,15H7Z" />
        </svg>
        Collapse All
      </button>
    `;

    // Insert controls
    const navTitle = primaryNav.querySelector('.md-nav__title');
    if (navTitle) {
      navTitle.after(controlsDiv);
    }

    // Add event listeners
    controlsDiv.querySelector('[data-action="expand-all"]').addEventListener('click', expandAll);
    controlsDiv.querySelector('[data-action="collapse-all"]').addEventListener('click', collapseAll);
  }

  function expandAll() {
    const items = document.querySelectorAll('.md-nav__item--nested');
    items.forEach(item => {
      if (!item.classList.contains('md-nav__item--active')) {
        toggleSection(item);
      }
    });
  }

  function collapseAll() {
    const items = document.querySelectorAll('.md-nav__item--nested');
    items.forEach(item => {
      if (item.classList.contains('md-nav__item--active')) {
        toggleSection(item);
      }
    });
  }

  /**
   * Keyboard navigation support
   */
  function implementKeyboardNavigation() {
    const nav = document.querySelector('.md-nav--primary');
    if (!nav) return;

    nav.addEventListener('keydown', (e) => {
      const current = document.activeElement;
      if (!current.classList.contains('md-nav__link')) return;

      let next = null;

      switch(e.key) {
        case 'ArrowDown':
          e.preventDefault();
          next = getNextLink(current);
          break;
        case 'ArrowUp':
          e.preventDefault();
          next = getPreviousLink(current);
          break;
        case 'ArrowRight':
          e.preventDefault();
          const parentItem = current.closest('.md-nav__item--nested');
          if (parentItem && !parentItem.classList.contains('md-nav__item--active')) {
            toggleSection(parentItem);
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          const parentItemCollapse = current.closest('.md-nav__item--nested');
          if (parentItemCollapse && parentItemCollapse.classList.contains('md-nav__item--active')) {
            toggleSection(parentItemCollapse);
          }
          break;
        case 'Home':
          e.preventDefault();
          next = nav.querySelector('.md-nav__link');
          break;
        case 'End':
          e.preventDefault();
          const links = nav.querySelectorAll('.md-nav__link');
          next = links[links.length - 1];
          break;
      }

      if (next) {
        next.focus();
        next.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  }

  function getNextLink(current) {
    const allLinks = Array.from(document.querySelectorAll('.md-nav__link'));
    const currentIndex = allLinks.indexOf(current);
    return allLinks[currentIndex + 1] || null;
  }

  function getPreviousLink(current) {
    const allLinks = Array.from(document.querySelectorAll('.md-nav__link'));
    const currentIndex = allLinks.indexOf(current);
    return allLinks[currentIndex - 1] || null;
  }

  /**
   * Add breadcrumb navigation
   */
  function addBreadcrumbs() {
    const activeLink = document.querySelector('.md-nav__link--active');
    if (!activeLink) return;

    const breadcrumbs = [];
    let current = activeLink.closest('.md-nav__item');

    while (current && current.classList.contains('md-nav__item')) {
      const link = current.querySelector(':scope > .md-nav__link');
      if (link) {
        breadcrumbs.unshift({
          text: link.textContent.trim(),
          href: link.getAttribute('href')
        });
      }
      current = current.parentElement.closest('.md-nav__item');
    }

    if (breadcrumbs.length > 1) {
      const breadcrumbNav = document.createElement('nav');
      breadcrumbNav.className = 'md-path';
      breadcrumbNav.setAttribute('aria-label', 'Breadcrumb');
      
      breadcrumbNav.innerHTML = breadcrumbs.map((crumb, index) => {
        const isLast = index === breadcrumbs.length - 1;
        return `
          <span class="md-path__item">
            ${isLast 
              ? `<span class="md-path__text">${crumb.text}</span>`
              : `<a href="${crumb.href}" class="md-path__link">${crumb.text}</a>`
            }
          </span>
        `;
      }).join('');

      const content = document.querySelector('.md-content');
      if (content) {
        content.insertBefore(breadcrumbNav, content.firstChild);
      }
    }
  }

  /**
   * Enhance search functionality
   */
  function enhanceSearch() {
    const searchInput = document.querySelector('.md-search__input');
    if (!searchInput) return;

    // Add keyboard shortcut (Ctrl/Cmd + K)
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
      }
    });

    // Add placeholder with shortcut hint
    searchInput.placeholder = 'Search documentation... (Ctrl+K)';

    // Highlight matching nav items as user types
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        highlightMatchingNavItems(e.target.value);
      }, 300);
    });
  }

  function highlightMatchingNavItems(query) {
    const links = document.querySelectorAll('.md-nav__link');
    
    links.forEach(link => {
      link.classList.remove('md-nav__link--search-match');
      
      if (query.length > 2) {
        const text = link.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
          link.classList.add('md-nav__link--search-match');
          
          // Expand parent sections
          let parent = link.closest('.md-nav__item--nested');
          while (parent) {
            if (!parent.classList.contains('md-nav__item--active')) {
              toggleSection(parent);
            }
            parent = parent.parentElement.closest('.md-nav__item--nested');
          }
        }
      }
    });
  }

  /**
   * Add reading progress indicator
   */
  function addProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.className = 'md-progress';
    progressBar.innerHTML = '<div class="md-progress__bar"></div>';
    
    const header = document.querySelector('.md-header');
    if (header) {
      header.appendChild(progressBar);
    }

    const progressBarFill = progressBar.querySelector('.md-progress__bar');

    window.addEventListener('scroll', () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      
      progressBarFill.style.width = Math.min(progress, 100) + '%';
    });
  }

  /**
   * Implement smooth scrolling for anchor links
   */
  function implementSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Update URL without triggering navigation
          history.pushState(null, '', href);
          
          // Update active TOC item
          updateActiveTocItem(target);
        }
      });
    });
  }

  function updateActiveTocItem(target) {
    const tocLinks = document.querySelectorAll('.md-nav--secondary .md-nav__link');
    tocLinks.forEach(link => link.classList.remove('md-nav__link--active'));
    
    const targetId = target.getAttribute('id');
    if (targetId) {
      const tocLink = document.querySelector(`.md-nav--secondary a[href="#${targetId}"]`);
      if (tocLink) {
        tocLink.classList.add('md-nav__link--active');
      }
    }
  }

  /**
   * Auto-scroll active item into view
   */
  function scrollActiveIntoView() {
    const activeLink = document.querySelector('.md-nav__link--active');
    if (activeLink) {
      setTimeout(() => {
        activeLink.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth'
        });
      }, 100);
    }
  }

  // Initialize on page load
  scrollActiveIntoView();

  // Re-initialize on navigation (for SPA behavior)
  if (typeof app !== 'undefined' && app.document$) {
    app.document$.subscribe(scrollActiveIntoView);
  }

})();

// Add CSS for controls and progress bar
(function() {
  const style = document.createElement('style');
  style.textContent = `
    .md-nav__controls {
      display: flex;
      gap: 0.5rem;
      padding: 0.5rem 1rem 1rem;
      border-bottom: 1px solid var(--tree-line-color);
      margin-bottom: 0.5rem;
    }

    .md-nav__control-btn {
      flex: 1;
      padding: 0.375rem 0.75rem;
      font-size: 0.75rem;
      font-weight: 500;
      border: 1px solid var(--tree-line-color);
      background: var(--sr-bg-secondary);
      color: var(--sr-text-secondary);
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.375rem;
      transition: all 0.15s;
    }

    .md-nav__control-btn:hover {
      background: var(--tree-hover-bg);
      color: var(--sr-text-primary);
      border-color: var(--sr-border);
    }

    .md-nav__control-btn svg {
      flex-shrink: 0;
    }

    .md-nav__link--search-match {
      background: rgba(0, 102, 255, 0.1) !important;
      color: var(--tree-active-color) !important;
    }

    .md-progress {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: transparent;
      z-index: 1000;
      pointer-events: none;
    }

    .md-progress__bar {
      height: 100%;
      background: linear-gradient(90deg, var(--sr-primary), var(--sr-success));
      width: 0%;
      transition: width 0.1s ease;
      box-shadow: 0 0 10px var(--sr-primary);
    }

    /* Smooth transitions for expand/collapse */
    .md-nav {
      transition: max-height 0.2s cubic-bezier(0.4, 0, 0.2, 1),
                  opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
    }
  `;
  document.head.appendChild(style);
})();

# StrataRouter Documentation - Quick Commands

Quick reference for common documentation tasks.

---

## Development Commands

### Serve Locally (Hot Reload)
```bash
cd C:\Users\raman\Downloads\agentdyne9\Stratarouter
mkdocs serve
# Open http://localhost:8000
```

### Build Static Site
```bash
mkdocs build
# Output in site/ directory
```

### Deploy to GitHub Pages
```bash
mkdocs gh-deploy
```

### Clean Build
```bash
rm -rf site/
mkdocs build
```

---

## Installation

### Install MkDocs & Dependencies
```bash
pip install mkdocs mkdocs-material pymdown-extensions mkdocs-minify-plugin mkdocs-git-revision-date-localized-plugin pillow cairosvg
```

### Or from requirements file
```bash
pip install -r docs-requirements.txt
```

### Create docs-requirements.txt if missing:
```txt
mkdocs>=1.5.3
mkdocs-material>=9.5.0
pymdown-extensions>=10.7
mkdocs-minify-plugin>=0.8.0
mkdocs-git-revision-date-localized-plugin>=1.2.0
pillow>=10.0.0
cairosvg>=2.7.0
```

---

## Quality Checks

### Check for Broken Links
```bash
mkdocs build
pip install linkchecker
linkchecker site/
```

### Spell Check
```bash
pip install codespell
codespell docs/
```

### Style Linting
```bash
pip install vale
vale docs/
```

### Validate YAML
```bash
python -c "import yaml; yaml.safe_load(open('mkdocs.yml'))"
```

---

## Content Creation

### Create New Page
```bash
# Example: Create new integration guide
touch docs/guides/integrations/langchain.md

# Add to mkdocs.yml under nav:
# - LangChain: guides/integrations/langchain.md
```

### Page Template
```markdown
# Page Title

Brief 2-3 sentence overview of what this page covers.

## Overview

## Quick Example

\`\`\`python
# Simple, working code example
from stratarouter import Router

router = Router()
result = router.route(query, embedding)
print(result.route_id)
\`\`\`

## Detailed Usage

## Advanced Features

## Troubleshooting

## Next Steps

- [Related Page 1](../path/to/page1.md)
- [Related Page 2](../path/to/page2.md)
```

---

## Diagrams

### Mermaid Syntax
````markdown
```mermaid
graph LR
    A[Start] --> B{Decision}
    B -->|Yes| C[Action 1]
    B -->|No| D[Action 2]
    C --> E[End]
    D --> E
```
````

### Architecture Diagram Template
````markdown
```mermaid
graph TB
    subgraph "Application"
        A[Your Code]
    end
    
    subgraph "StrataRouter"
        B[Core Engine]
        C[Runtime]
    end
    
    subgraph "Infrastructure"
        D[Database]
        E[Cache]
    end
    
    A --> B
    B --> C
    C --> D
    C --> E
    
    style B fill:#4A9EFF
    style C fill:#00C853
```
````

---

## Special Components

### Code Playground
```html
<div class="code-playground">
    <div class="code-playground-tabs">
        <div class="code-playground-tab active">Python</div>
        <div class="code-playground-tab">Output</div>
    </div>
    <div class="code-playground-content">
        <div style="display: block;">
```python
from stratarouter import Router
router = Router()
```
        </div>
        <div style="display: none;">
```
Route ID: billing
Confidence: 0.94
```
        </div>
    </div>
</div>
```

### Metrics Callout
```html
<div class="metrics-callout">
    <div class="metric-item">
        <span class="metric-value">8.7ms</span>
        <span class="metric-label">P99 Latency</span>
    </div>
    <div class="metric-item">
        <span class="metric-value">18K</span>
        <span class="metric-label">Req/s</span>
    </div>
    <div class="metric-item">
        <span class="metric-value">95.4%</span>
        <span class="metric-label">Accuracy</span>
    </div>
</div>
```

### Comparison Table
```markdown
| Feature | StrataRouter | Alternative |
|---------|--------------|-------------|
| Latency | <span class="win">8.7ms</span> | 178ms |
| Memory  | <span class="win">64MB</span> | 2.1GB |
```

### Pros/Cons
```html
<div class="pros-cons">
    <div class="pros-list">
        <h3>✅ Advantages</h3>
        <ul>
            <li>Lightning fast</li>
            <li>Memory efficient</li>
        </ul>
    </div>
    <div class="cons-list">
        <h3>❌ Tradeoffs</h3>
        <ul>
            <li>Requires setup</li>
            <li>Learning curve</li>
        </ul>
    </div>
</div>
```

### Admonitions
```markdown
!!! note "Quick Tip"
    This is a helpful note.

!!! warning "Important"
    Pay attention to this.

!!! danger "Critical"
    This is very important.

!!! success "Best Practice"
    Follow this pattern.

!!! info "Did You Know?"
    Interesting fact.
```

---

## Search Setup (Algolia)

### Apply for DocSearch
1. Go to https://docsearch.algolia.com/apply/
2. Fill form with:
   - URL: https://docs.stratarouter.dev
   - Email: docs@stratarouter.dev
   - Repo: https://github.com/agentdyne9/stratarouter

### Add to mkdocs.yml
```yaml
extra:
  search:
    provider: algolia
    app_id: YOUR_APP_ID
    api_key: YOUR_API_KEY
    index_name: stratarouter
```

---

## Analytics Setup

### Google Analytics 4
1. Create GA4 property
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to mkdocs.yml:

```yaml
extra:
  analytics:
    provider: google
    property: G-XXXXXXXXXX
```

### Track Custom Events
```javascript
// In interactive.js
gtag('event', 'action_name', {
    category: 'category_name',
    label: 'label_name',
    value: 1
});
```

---

## Version Management

### Create New Version
```bash
# Install mike
pip install mike

# Deploy version
mike deploy --push --update-aliases 0.2 latest

# Set default version
mike set-default --push latest

# List versions
mike list
```

### Version Selector in Docs
Already configured in mkdocs.yml:
```yaml
extra:
  version:
    provider: mike
    default: stable
```

---

## Git Workflow

### Commit Documentation Changes
```bash
git add docs/
git commit -m "docs: add integration guides"
git push origin main
```

### Auto-deploy on Push
GitHub Actions (create `.github/workflows/docs.yml`):
```yaml
name: Deploy Docs
on:
  push:
    branches: [main]
    paths: ['docs/**', 'mkdocs.yml']
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
      - run: pip install -r docs-requirements.txt
      - run: mkdocs gh-deploy --force
```

---

## Troubleshooting

### Build Errors

**Error**: "Config file 'mkdocs.yml' does not exist"
```bash
# Make sure you're in the right directory
cd C:\Users\raman\Downloads\agentdyne9\Stratarouter
```

**Error**: "Could not find MkDocs configuration"
```bash
# Check YAML syntax
python -c "import yaml; yaml.safe_load(open('mkdocs.yml'))"
```

**Error**: "No module named 'mkdocs'"
```bash
# Install dependencies
pip install -r docs-requirements.txt
```

### Broken Links

**Find broken links**:
```bash
mkdocs build
linkchecker site/ --check-extern
```

**Fix internal links**:
- Use relative paths: `[Link](../page.md)`
- Not absolute: `[Link](/page.md)`

### CSS Not Loading

**Clear browser cache**:
- Chrome: Ctrl+Shift+Del
- Check browser console (F12)

**Rebuild**:
```bash
rm -rf site/
mkdocs build
mkdocs serve
```

---

## File Locations Quick Reference

```
Stratarouter/
├── mkdocs.yml                     # Main config
├── docs-requirements.txt          # Python deps
├── docs/
│   ├── index.md                   # Home page
│   ├── stylesheets/
│   │   ├── minimal.css
│   │   ├── premium.css
│   │   └── interactive.css
│   ├── javascripts/
│   │   ├── interactive.js
│   │   └── mathjax.js
│   ├── about/
│   ├── getting-started/
│   ├── core/
│   ├── runtime/
│   ├── guides/
│   ├── enterprise/
│   ├── reference/
│   └── community/
└── site/                          # Built site (git ignored)
```

---

## Useful Links

- **MkDocs**: https://www.mkdocs.org/
- **Material Theme**: https://squidfunk.github.io/mkdocs-material/
- **Mermaid**: https://mermaid.js.org/
- **Algolia DocSearch**: https://docsearch.algolia.com/
- **Google Analytics**: https://analytics.google.com/

---

## Quick Wins

### Improve Page Load Time
1. Enable minification (already configured)
2. Optimize images (use WebP)
3. Enable CDN
4. Lazy load images

### Improve Search
1. Apply for Algolia DocSearch
2. Add keywords to meta tags
3. Improve headings structure

### Improve SEO
1. Add meta descriptions
2. Use semantic HTML
3. Add OpenGraph tags
4. Create sitemap (auto-generated)

---

**Last Updated**: January 11, 2026  
**Maintained By**: AgentDyne9 Team

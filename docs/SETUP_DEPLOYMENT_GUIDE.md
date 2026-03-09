# Documentation Setup & Deployment Guide

This guide explains how to set up, build, and deploy the StrataRouter documentation locally and to production.

## Prerequisites

### Required
- **Python**: 3.8 or higher
- **pip**: Latest version

### Recommended
- **Node.js**: 16+ (for faster builds)
- **Git**: For version control
- **Docker**: For containerized deployment

## Local Development Setup

### 1. Install Dependencies

```bash
# Navigate to project root
cd C:\Users\raman\Downloads\agentdyne9\Stratarouter

# Install Python dependencies
pip install mkdocs-material mkdocs-minify-plugin mkdocs-git-revision-date-localized-plugin

# Or use requirements file (if created)
pip install -r docs-requirements.txt
```

### 2. Verify Installation

```bash
# Check MkDocs version
mkdocs --version

# Should output: mkdocs, version 1.5.0 or higher
```

### 3. Start Local Server

```bash
# Serve documentation locally
mkdocs serve

# Output:
# INFO     -  Building documentation...
# INFO     -  Cleaning site directory
# INFO     -  Documentation built in 0.50 seconds
# INFO     -  [10:30:45] Watching paths for changes: 'docs', 'mkdocs.yml'
# INFO     -  [10:30:45] Serving on http://127.0.0.1:8000/
```

### 4. Open in Browser

Navigate to: `http://127.0.0.1:8000/`

The documentation will auto-reload when you make changes to:
- Any `.md` files in `docs/`
- `mkdocs.yml` configuration
- CSS files in `docs/stylesheets/`

## Project Structure

```
Stratarouter/
├── mkdocs.yml                    # Main configuration
├── docs-requirements.txt         # Python dependencies
├── docs/
│   ├── index.md                  # Home page
│   ├── README.md                 # Documentation hub
│   ├── DOCUMENTATION_COMPLETION_SUMMARY.md  # Progress tracker
│   │
│   ├── stylesheets/
│   │   ├── premium.css           # Premium styles (NEW)
│   │   └── minimal.css           # Minimal styles
│   │
│   ├── javascripts/
│   │   └── minimal.js            # Custom JavaScript
│   │
│   ├── assets/
│   │   ├── logo.svg              # Logo
│   │   └── favicon.svg           # Favicon
│   │
│   ├── about/                    # About section
│   ├── getting-started/          # Getting started guides
│   ├── core/                     # Core documentation
│   ├── runtime/                  # Runtime documentation
│   ├── guides/                   # User guides
│   │   ├── integrations/         # Integration guides
│   │   ├── production/           # Production guides
│   │   └── advanced/             # Advanced guides
│   ├── enterprise/               # Enterprise docs
│   ├── reference/                # Reference docs
│   └── community/                # Community pages
│
└── site/                         # Built site (auto-generated)
```

## Building Documentation

### Build for Development

```bash
# Build static site
mkdocs build

# Output will be in site/ directory
ls site/
```

### Build for Production

```bash
# Clean previous build
rm -rf site/

# Build with optimizations
mkdocs build --clean --strict

# Flags:
# --clean: Remove old files before building
# --strict: Fail on warnings (ensures quality)
```

### Verify Build

```bash
# Check build output
ls -lah site/

# Test built site locally
cd site/
python -m http.server 8000

# Open http://localhost:8000
```

## Deployment Options

### Option 1: GitHub Pages (Recommended)

**Setup** (one-time):
```bash
# Ensure gh-pages branch exists
git checkout -b gh-pages
git push origin gh-pages
git checkout main
```

**Deploy**:
```bash
# Deploy to GitHub Pages
mkdocs gh-deploy

# Output:
# INFO     -  Cleaning site directory
# INFO     -  Building documentation to directory: site
# INFO     -  Copying 'site' to 'gh-pages' branch and pushing to GitHub.
```

**Access**: `https://agentdyne9.github.io/stratarouter/`

**Custom Domain** (optional):
```bash
# Add CNAME file
echo "docs.stratarouter.dev" > docs/CNAME

# Rebuild and deploy
mkdocs gh-deploy
```

### Option 2: Netlify

**Setup**:
1. Create `netlify.toml`:
   ```toml
   [build]
     command = "mkdocs build"
     publish = "site"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. Connect GitHub repo to Netlify
3. Deploy automatically on push

**Custom Domain**:
Configure in Netlify dashboard

### Option 3: Vercel

**Setup**:
1. Create `vercel.json`:
   ```json
   {
     "buildCommand": "mkdocs build",
     "outputDirectory": "site"
   }
   ```

2. Connect GitHub repo to Vercel
3. Deploy automatically on push

### Option 4: Docker

**Dockerfile**:
```dockerfile
FROM python:3.11-slim

WORKDIR /docs

# Install dependencies
COPY docs-requirements.txt .
RUN pip install --no-cache-dir -r docs-requirements.txt

# Copy documentation
COPY . .

# Build docs
RUN mkdocs build

# Serve with nginx
FROM nginx:alpine
COPY --from=0 /docs/site /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Build and Run**:
```bash
# Build image
docker build -t stratarouter-docs .

# Run container
docker run -d -p 8080:80 stratarouter-docs

# Access http://localhost:8080
```

### Option 5: AWS S3 + CloudFront

**Setup**:
```bash
# Build docs
mkdocs build

# Sync to S3
aws s3 sync site/ s3://docs.stratarouter.dev --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DIST_ID \
  --paths "/*"
```

**Automation** (GitHub Actions):
```yaml
name: Deploy Docs

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-python@v4
        with:
          python-version: '3.11'
      
      - name: Install dependencies
        run: pip install mkdocs-material mkdocs-minify-plugin
      
      - name: Build docs
        run: mkdocs build
      
      - name: Deploy to S3
        uses: jakejarvis/s3-sync-action@master
        with:
          args: --delete
        env:
          AWS_S3_BUCKET: ${{ secrets.AWS_S3_BUCKET }}
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          SOURCE_DIR: 'site'
```

### Option 6: Self-Hosted (VPS)

**Setup** (Ubuntu/Debian):
```bash
# SSH to server
ssh user@your-server.com

# Install dependencies
sudo apt update
sudo apt install -y python3 python3-pip nginx

# Install MkDocs
pip3 install mkdocs-material mkdocs-minify-plugin

# Clone repository
git clone https://github.com/agentdyne9/stratarouter.git
cd stratarouter

# Build docs
mkdocs build

# Copy to nginx
sudo cp -r site/* /var/www/html/

# Configure nginx
sudo nano /etc/nginx/sites-available/docs

# Add:
server {
    listen 80;
    server_name docs.stratarouter.dev;
    root /var/www/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/docs /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

**SSL with Let's Encrypt**:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d docs.stratarouter.dev
```

**Auto-Deploy with Git Hooks**:
```bash
# On server, create post-receive hook
cat > /home/git/stratarouter.git/hooks/post-receive << 'EOF'
#!/bin/bash
cd /var/www/stratarouter
git pull origin main
mkdocs build
sudo cp -r site/* /var/www/html/
EOF

chmod +x /home/git/stratarouter.git/hooks/post-receive
```

## CI/CD Automation

### GitHub Actions (Recommended)

Create `.github/workflows/docs.yml`:

```yaml
name: Build and Deploy Docs

on:
  push:
    branches: [main]
    paths:
      - 'docs/**'
      - 'mkdocs.yml'
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
        with:
          fetch-depth: 0  # Full history for git-revision-date
      
      - name: Setup Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'
          cache: 'pip'
      
      - name: Install dependencies
        run: |
          pip install mkdocs-material
          pip install mkdocs-minify-plugin
          pip install mkdocs-git-revision-date-localized-plugin
      
      - name: Build documentation
        run: mkdocs build --strict
      
      - name: Test built site
        run: |
          cd site
          python -m http.server 8000 &
          sleep 2
          curl -f http://localhost:8000 || exit 1
      
      - name: Deploy to GitHub Pages
        if: github.event_name == 'push' && github.ref == 'refs/heads/main'
        run: mkdocs gh-deploy --force
```

### GitLab CI

Create `.gitlab-ci.yml`:

```yaml
image: python:3.11

stages:
  - build
  - deploy

before_script:
  - pip install mkdocs-material mkdocs-minify-plugin

build:
  stage: build
  script:
    - mkdocs build --strict
  artifacts:
    paths:
      - site/
  only:
    - main
    - merge_requests

deploy:
  stage: deploy
  script:
    - mkdocs gh-deploy --force
  only:
    - main
```

## Configuration Management

### Environment Variables

Create `.env`:
```bash
# Analytics
GOOGLE_ANALYTICS_KEY=G-XXXXXXXXXX

# Custom settings
SITE_URL=https://docs.stratarouter.dev
REPO_URL=https://github.com/agentdyne9/stratarouter
```

Load in `mkdocs.yml`:
```yaml
site_url: !ENV [SITE_URL, 'https://docs.stratarouter.dev']
```

### Multi-Environment Config

**Development** (`mkdocs.dev.yml`):
```yaml
INHERIT: mkdocs.yml
site_url: http://localhost:8000
use_directory_urls: false
```

**Production** (`mkdocs.prod.yml`):
```yaml
INHERIT: mkdocs.yml
site_url: https://docs.stratarouter.dev
strict: true
```

**Usage**:
```bash
# Development
mkdocs serve -f mkdocs.dev.yml

# Production
mkdocs build -f mkdocs.prod.yml
```

## Monitoring & Analytics

### Google Analytics 4

Already configured in `mkdocs.yml`:
```yaml
extra:
  analytics:
    provider: google
    property: !ENV GOOGLE_ANALYTICS_KEY
```

### Custom Analytics

Add to `docs/javascripts/minimal.js`:
```javascript
// Track page views
document.addEventListener('DOMContentLoaded', function() {
  fetch('/api/analytics', {
    method: 'POST',
    body: JSON.stringify({
      page: window.location.pathname,
      timestamp: new Date().toISOString()
    })
  });
});
```

### Uptime Monitoring

Use tools like:
- **UptimeRobot**: Free, simple
- **Pingdom**: Professional monitoring
- **StatusCake**: Free tier available

## Troubleshooting

### Build Errors

**Issue**: `Config file 'mkdocs.yml' does not exist`
```bash
# Solution: Ensure you're in the right directory
cd C:\Users\raman\Downloads\agentdyne9\Stratarouter
```

**Issue**: `Module 'mkdocs-material' not found`
```bash
# Solution: Install dependencies
pip install mkdocs-material
```

**Issue**: Build warnings about missing files
```bash
# Solution: Use --clean flag
mkdocs build --clean
```

### Deployment Errors

**Issue**: GitHub Pages 404
```bash
# Solution: Check CNAME and gh-pages branch
git branch -a
cat docs/CNAME
```

**Issue**: CSS not loading
```bash
# Solution: Check paths in mkdocs.yml
# Ensure extra_css paths are correct
```

### Performance Issues

**Issue**: Slow build times
```bash
# Solution: Use incremental builds during development
mkdocs serve  # Auto-rebuilds only changed files
```

**Issue**: Large site size
```bash
# Solution: Enable minification
# Already configured in mkdocs.yml
```

## Best Practices

### 1. Version Control
- Commit `mkdocs.yml` and `docs/` directory
- Ignore `site/` directory (add to `.gitignore`)
- Use meaningful commit messages
- Tag releases (e.g., `v1.0.0`)

### 2. Content Organization
- Keep files organized by topic
- Use descriptive filenames
- Include index files in each directory
- Link related pages

### 3. Performance
- Optimize images before adding
- Use WebP format when possible
- Enable minification in production
- Use CDN for assets

### 4. Accessibility
- Use semantic HTML in markdown
- Include alt text for images
- Test with screen readers
- Maintain good color contrast

### 5. SEO
- Write descriptive titles
- Include meta descriptions
- Use proper heading hierarchy
- Add structured data

## Maintenance

### Regular Tasks

**Daily**:
- Monitor analytics
- Check for broken links
- Review feedback/issues

**Weekly**:
- Update changelog
- Review and merge PRs
- Check performance metrics

**Monthly**:
- Update dependencies
- Review and update content
- Optimize SEO

**Quarterly**:
- Major content review
- User survey
- Competitive analysis

### Updating Dependencies

```bash
# Check outdated packages
pip list --outdated

# Update specific package
pip install --upgrade mkdocs-material

# Update all packages
pip install --upgrade mkdocs-material mkdocs-minify-plugin

# Test after updates
mkdocs build --strict
```

## Support

### Documentation Issues
- [GitHub Issues](https://github.com/agentdyne9/stratarouter/issues)
- [Discord Community](https://discord.gg/stratarouter)

### Technical Support
- Email: docs@stratarouter.dev
- Enterprise: enterprise@stratarouter.dev

---

**Ready to deploy?** Follow the steps above and your documentation will be live! 🚀

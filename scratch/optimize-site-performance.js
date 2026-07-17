const fs = require('fs');
const path = require('path');

const rootDir = 'c:/Users/admin/softverse';
const files = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

const FONT_LINK_OLD = /<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=Google\+Sans:ital,opsz,wght@0,17\.\.18,400\.\.700;1,17\.\.18,400\.\.700&display=swap" rel="stylesheet">/g;
const FONT_LINK_NEW = '<link href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet">';

// Standardization for footer to ensure no social links and correct emails
const FOOTER_REPLACEMENT = `
  <!-- ===== FOOTER ===== -->
  <footer id="footer" class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="footer-logo">
            <div class="logo-icon">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="36" height="36" rx="8" stroke="currentColor" stroke-width="2.5"/>
                <path d="M12 14L20 10L28 14V22L20 26L12 22V14Z" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M20 10V26" stroke="currentColor" stroke-width="1.5"/>
                <path d="M12 14L28 22" stroke="currentColor" stroke-width="1.5"/>
                <path d="M28 14L12 22" stroke="currentColor" stroke-width="1.5"/>
              </svg>
            </div>
            <span class="logo-text">Softverse<span class="logo-highlight">Systems</span></span>
          </a>
          <p class="footer-tagline">Engineering tomorrow's digital solutions today. Your trusted technology partner for AI, cloud, and enterprise software.</p>
        </div>
        <div class="footer-links-group">
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About Softverse</a></li>
            <li><a href="career.html">Career</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>
        <div class="footer-links-group">
          <h4>Services</h4>
          <ul>
            <li><a href="software-development-services.html">Software Development</a></li>
            <li><a href="mobile-application-development-services.html">Mobile App Development</a></li>
            <li><a href="artificial-intelligence.html">AI & ML Solutions</a></li>
            <li><a href="cyber-security.html">Cyber Security</a></li>
          </ul>
        </div>
        <div class="footer-links-group">
          <h4>Emails</h4>
          <ul>
            <li><a href="mailto:sales@softversesystems.com">sales@softversesystems.com</a></li>
            <li><a href="mailto:info@softversesystems.com">info@softversesystems.com</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Softverse Systems. All rights reserved.</p>
      </div>
    </div>
  </footer>`;

files.forEach(file => {
    const filePath = path.join(rootDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // 1. Optimize Fonts
    if (content.match(FONT_LINK_OLD)) {
        content = content.replace(FONT_LINK_OLD, FONT_LINK_NEW);
        modified = true;
    }

    // 2. Standardize Footer (Remove social links, fix emails)
    const footerRegex = /<footer[\s\S]*?<\/footer>/i;
    if (content.match(footerRegex)) {
        content = content.replace(footerRegex, FOOTER_REPLACEMENT);
        modified = true;
    }

    // 3. Lazy Load Images (excluding logos and heroes)
    // We target images that don't have loading="lazy" yet
    const imgRegex = /<img (?!.*loading="lazy")([^>]+)>/g;
    content = content.replace(imgRegex, (match, attrs) => {
        // Skip nav logo or hero background graphics
        if (attrs.includes('logo') || attrs.includes('nav') || attrs.includes('hero-bg')) {
            return match;
        }
        modified = true;
        return `<img ${attrs} loading="lazy" decoding="async">`;
    });

    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Optimized: ${file}`);
    } else {
        console.log(`Skipped (Already Optimized): ${file}`);
    }
});

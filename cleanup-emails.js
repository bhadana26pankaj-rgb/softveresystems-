const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('./').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    const original = content;

    // Standardize all general contact emails to sales@
    content = content.replace(/hello@softversesystems\.com/g, 'sales@softversesystems.com');
    // Standardize all career/resume emails to info@
    content = content.replace(/resume@softversesystems\.com/g, 'info@softversesystems.com');

    // Footer standardization: Ensure both emails are present in the footer
    // This is trickier if footers vary. I'll target the footer-grid specifically
    if (content.includes('footer-grid') && !content.includes('mailto:info@softversesystems.com')) {
        // If info email is missing in footer, it's likely an old footer format
        // I'll add the Emails group before the closing div of footer-grid
        content = content.replace('</div><div class="footer-bottom">', '</div><div class="footer-links-group"><h4>Emails</h4><ul><li><a href="mailto:sales@softversesystems.com">sales@softversesystems.com</a></li><li><a href="mailto:info@softversesystems.com">info@softversesystems.com</a></li></ul></div></div><div class="footer-bottom">');
    }

    if (content !== original) {
        fs.writeFileSync(file, content);
        console.log(`Updated emails in: ${file}`);
    }
});

const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('./').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    const original = content;

    // 1. Remove phone call-to-action buttons/links
    // Targets: <a href="tel:...">...</a> and its content
    // We look for patterns like: <a href="tel:+12092607499" class="btn btn-outline-white" id="cta-phone">...</a>
    // and also simpler ones: <a href="tel:+12092607499">(+1) 209-260-7499</a>
    
    // Regex to capture the whole <a> tag starting with href="tel:"
    // It handles cases where there might be icons or formatted text inside
    const telRegex = /<a\s+[^>]*href="tel:[^"]*"[^>]*>([\s\S]*?)<\/a>/gi;
    content = content.replace(telRegex, '');

    // 2. Remove plain text phone numbers if any are left
    const phoneStrings = [
        /\(\+1\) 209-260-7499/g,
        /\+1 \(234\) 567-890/g,
        /\+12092607499/g
    ];
    phoneStrings.forEach(regex => {
        content = content.replace(regex, '');
    });

    // 3. Cleanup: If removing the link left an empty or trailing separator/icon (rare but possible)
    // In our case, the buttons are usually standalone in .cta-actions

    if (content !== original) {
        fs.writeFileSync(file, content);
        console.log(`Removed phone number from: ${file}`);
    }
});

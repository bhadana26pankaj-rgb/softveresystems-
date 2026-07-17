const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('./').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Pattern: <div class="hero-badge">...</div><br><br><h1
    // Using a regex that handles both one-line and multi-line versions
    const original = content;
    
    // Targeted replace for the hero context
    content = content.replace(/(<div class="hero-badge">[\s\S]*?<\/div>)\s*<br\s*\/?>\s*<br\s*\/?>\s*(<h1)/gi, '$1\n      $2');
    
    if (content !== original) {
        fs.writeFileSync(file, content);
        console.log(`Cleaned up: ${file}`);
    }
});

const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'frontend/stitch/code.html');
const outputFile = path.join(__dirname, 'frontend/app/page.jsx');

let html = fs.readFileSync(inputFile, 'utf-8');

// Extract the body content (skip head, scripts, etc.)
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
let bodyContent = html;
if (bodyMatch && bodyMatch[1]) {
    bodyContent = bodyMatch[1];
}

// Strip out existing comments
bodyContent = bodyContent.replace(/<!--[\s\S]*?-->/g, '');

// Basic JSX conversions
let jsx = bodyContent;
jsx = jsx.replace(/class=/g, 'className=');
jsx = jsx.replace(/for=/g, 'htmlFor=');
jsx = jsx.replace(/tabindex=/g, 'tabIndex=');
jsx = jsx.replace(/viewbox=/g, 'viewBox=');
jsx = jsx.replace(/stroke-linecap=/g, 'strokeLinecap=');
jsx = jsx.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
jsx = jsx.replace(/stroke-width=/g, 'strokeWidth=');
jsx = jsx.replace(/clip-rule=/g, 'clipRule=');
jsx = jsx.replace(/fill-rule=/g, 'fillRule=');
jsx = jsx.replace(/stroke-dasharray=/g, 'strokeDasharray=');
jsx = jsx.replace(/stroke-dashoffset=/g, 'strokeDashoffset=');

// Fix inline styles, explicitly handle width: 85% case in code.html
jsx = jsx.replace(/style="width: 85%"/g, 'style={{ width: "85%" }}');

// Fix self-closing tags
jsx = jsx.replace(/<img(.*?)>/g, (match) => {
    if (match.endsWith('/>')) return match;
    return match.slice(0, -1) + ' />';
});
jsx = jsx.replace(/<hr(.*?)>/g, (match) => {
    if (match.endsWith('/>')) return match;
    return match.slice(0, -1) + ' />';
});
jsx = jsx.replace(/<br(.*?)>/g, (match) => {
    if (match.endsWith('/>')) return match;
    return match.slice(0, -1) + ' />';
});
jsx = jsx.replace(/<input(.*?)>/g, (match) => {
    if (match.endsWith('/>')) return match;
    return match.slice(0, -1) + ' />';
});

// Update links
// Log in button => /login
jsx = jsx.replace(/<button className="text-sm font-semibold text-slate-300 hover:text-primary px-4 py-2 transition-colors">Log in<\/button>/g, '<Link href="/login"><button className="text-sm font-semibold text-slate-300 hover:text-primary px-4 py-2 transition-colors">Log in</button></Link>');

// Get Started button => /signup
jsx = jsx.replace(/<button class(Name)?="text-sm font-semibold text-white gradient-bg px-5 py-2\.5 rounded-custom hover:opacity-90 transition-opacity shadow-lg shadow-primary\/20">Get Started<\/button>/g, '<Link href="/signup"><button className="text-sm font-semibold text-white gradient-bg px-5 py-2.5 rounded-custom hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">Get Started</button></Link>');

// Free / Try buttons in hero and CTA to /signup
jsx = jsx.replace(/<button className="bg-primary text-white font-bold py-4 px-8 rounded-custom hover:bg-opacity-90 transition-all shadow-xl shadow-primary\/25">Get Started Free<\/button>/g, '<Link href="/signup"><button className="bg-primary text-white font-bold py-4 px-8 rounded-custom hover:bg-opacity-90 transition-all shadow-xl shadow-primary/25">Get Started Free</button></Link>');

jsx = jsx.replace(/<button className="bg-white text-primary font-bold py-4 px-10 rounded-custom hover:shadow-xl transition-all">Try Onboarding Buddy Now<\/button>/g, '<Link href="/signup"><button className="bg-white text-primary font-bold py-4 px-10 rounded-custom hover:shadow-xl transition-all">Try Onboarding Buddy Now</button></Link>');

// Replace <a> tags inside nav that refer to sections with Link components or keep them since they are anchors
// Actually anchors `#features` can stay as `<a href="#features">`

const pageCode = `import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="bg-dark-950 text-slate-200 font-sans antialiased overflow-x-hidden">
      ${jsx}
    </div>
  );
}
`;

fs.writeFileSync(outputFile, pageCode);
console.log('Conversion completed successfully.');

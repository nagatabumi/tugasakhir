const fs = require('fs');
const path = require('path');
const { compile } = require('@tailwindcss/node');
const { Scanner } = require('@tailwindcss/oxide');

async function buildCss() {
  const root = __dirname;
  const inputCss = '@import "tailwindcss";\n';

  const compiler = await compile(inputCss, {
    base: root,
    from: path.join(root, 'app', 'globals.css'),
    onDependency: () => {},
  });

  const scanner = new Scanner({
    sources: [{ base: root, pattern: '**/*.{tsx,ts,jsx,js,html}', negated: false }],
  });

  const candidates = scanner.scan();
  console.log(`Scanned ${candidates.length} candidate classes.`);

  const outputCss = compiler.build([...candidates]);
  const finalCssPath = path.join(root, 'app', 'globals.css');

  // Custom utilities & styling
  const customExtras = `
/* Custom theme variables */
:root {
  --background: #F8F3E8;
  --foreground: #6B4226;
  --color-cream: #F8F3E8;
  --color-cream-light: #FDFAF5;
  --color-cream-dark: #EADEC7;
  --color-dark-brown: #6B4226;
  --color-dark-brown-light: #8A5734;
  --color-dark-brown-dark: #462A17;
  --color-leaf-green: #526B3B;
  --color-leaf-green-light: #6A8A4E;
  --color-leaf-green-dark: #3B4D2A;
  --color-gold: #C9A45C;
  --color-gold-light: #DEC07E;
  --color-gold-dark: #A58239;
  --font-serif: "Playfair Display", Georgia, Cambria, serif;
  --font-sans: "DM Sans", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
}

body {
  background-color: #F8F3E8;
  color: #6B4226;
  font-family: var(--font-sans);
}

h1, h2, h3, h4, .font-serif {
  font-family: var(--font-serif);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fadeIn {
  animation: fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: #F8F3E8;
}
::-webkit-scrollbar-thumb {
  background: #C9A45C;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #6B4226;
}
`;

  fs.writeFileSync(finalCssPath, outputCss + '\n' + customExtras, 'utf8');
  console.log(`Generated app/globals.css (${(outputCss.length / 1024).toFixed(1)} KB) successfully!`);
}

buildCss().catch(console.error);

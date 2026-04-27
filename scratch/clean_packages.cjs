const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'src', 'data', 'packageDetails.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Function to clean a string of display hyphens
function cleanString(str) {
  // Replace numeric ranges like "5-7" with "5 to 7"
  str = str.replace(/(\d+)-(\d+)/g, '$1 to $2');
  // Replace en-dashes and em-dashes
  str = str.replace(/[–—]/g, ' ');
  // Replace standalone hyphens or word-joining hyphens with spaces
  // This is a bit broad, but we only apply it to specific fields
  str = str.replace(/-/g, ' ');
  // Clean up double spaces
  str = str.replace(/\s+/g, ' ');
  return str.trim();
}

// We will use a regex to find blocks of text within specific fields
// This is safer than a global replace to avoid breaking slugs and paths

const fieldsToClean = [
  'title', 'subtitle', 'description', 'duration', 'day', 'distance', 'time', 'elevation', 'accommodation'
];

fieldsToClean.forEach(field => {
  const regex = new RegExp(`(${field}:\\s*")([^"]+)(")`, 'g');
  content = content.replace(regex, (match, p1, p2, p3) => {
    return p1 + cleanString(p2) + p3;
  });
});

// For arrays like highlights, included, excluded
const arrayFields = ['highlights', 'included', 'excluded'];
arrayFields.forEach(field => {
  const regex = new RegExp(`(${field}:\\s*\\[)([\\s\\S]*?)(\\])`, 'g');
  content = content.replace(regex, (match, p1, p2, p3) => {
    // Clean each string within the array
    const cleanedArray = p2.replace(/"([^"]+)"/g, (m, p) => `"${cleanString(p)}"`);
    return p1 + cleanedArray + p3;
  });
});

fs.writeFileSync(filePath, content);
console.log('Successfully cleaned packageDetails.ts');

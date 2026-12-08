// Served from public/resume/. Relative (no leading slash) so it resolves next to
// index.html in dev, preview and any build folder; the space is URL-encoded.
export const RESUME_URL = 'resume/Vignesh%20Sundararaj_Resume.pdf';
const RESUME_FILENAME = 'Vignesh Sundararaj_Resume.pdf';

// résumé: save through the downloads capability, else the link opens the PDF
let dl = null;
if (typeof window !== 'undefined' && window.claude && window.claude.use) {
  window.claude.use('downloads').then(d => { dl = d; }).catch(() => {});
}

async function handleClick(e) {
  if (!dl) return;
  e.preventDefault();
  try {
    const blob = await (await fetch(RESUME_URL)).blob();
    await dl.save({ filename: RESUME_FILENAME, data: blob });
  } catch (err) { window.location.href = RESUME_URL; }
}

export default function ResumeLink({ className = '', children }) {
  return (
    <a href={RESUME_URL} download={RESUME_FILENAME} className={`${className} cv`.trim()} onClick={handleClick}>
      {children}
    </a>
  );
}

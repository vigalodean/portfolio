export const RESUME_URL = '/_blob/8126a7ab74e76a9373b5fe6ae6263afd';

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
    await dl.save({ filename: 'Vignesh Sundararaj_Resume.pdf', data: blob });
  } catch (err) { window.location.href = RESUME_URL; }
}

export default function ResumeLink({ className = '', children }) {
  return (
    <a href={RESUME_URL} className={`${className} cv`.trim()} onClick={handleClick}>
      {children}
    </a>
  );
}

import type { YearbookPage } from '@/data/yearbook';
export async function exportYearbook(
  root: HTMLElement,
  pages: YearbookPage[],
  url: string,
  onProgress: (n: number) => void,
) {
  const [{ jsPDF }, { toJpeg, getFontEmbedCSS }] = await Promise.all([
    import('jspdf'),
    import('html-to-image'),
  ]);
  await document.fonts.ready;
  await Promise.all(
    Array.from(root.querySelectorAll('img')).map((img) => img.decode().catch(() => {})),
  );
  const nodes = Array.from(root.querySelectorAll<HTMLElement>('.page-design'));
  if (nodes.length !== 20) throw new Error('The full book is not ready yet. Please try again.');
  const fontEmbedCSS = await getFontEmbedCSS(nodes[0]);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [180, 240],
    compress: true,
  });
  pdf.setProperties({
    title: 'Our Little Memories — TK Pelita Ceria',
    subject: 'Kindergarten yearbook 2025 / 2026',
    author: 'TK Pelita Ceria · Fictional demo',
    keywords: 'yearbook, kindergarten, memories',
  });
  for (let i = 0; i < nodes.length; i++) {
    const data = await toJpeg(nodes[i], {
      quality: 0.95,
      pixelRatio: 2,
      width: 480,
      height: 640,
      fontEmbedCSS,
      backgroundColor: getComputedStyle(nodes[i]).backgroundColor,
      cacheBust: false,
    });
    if (i > 0) pdf.addPage([180, 240]);
    pdf.addImage(data, 'JPEG', 0, 0, 180, 240);
    if (pages[i].kind === 'video')
      pdf.link(12, 55, 156, 155, {
        url: new URL(
          pages[i].group === 1 ? '/yearbook/videos/graduation.mp4' : '/yearbook/videos/memory.mp4',
          url,
        ).href,
      });
    if (pages[i].kind === 'questions' || pages[i].kind === 'back')
      pdf.link(12, 15, 156, 210, { url: `${url}#page=${pages[i].id}` });
    if (pages[i].kind === 'contents') {
      [4, 6, 12, 14, 16, 18].forEach((p, j) =>
        pdf.link(15, 64 + j * 22, 150, 21, { pageNumber: p }),
      );
    }
    onProgress(i + 1);
    await new Promise((r) => setTimeout(r, 0));
  }
  pdf.save('Our-Little-Memories-2026.pdf');
}

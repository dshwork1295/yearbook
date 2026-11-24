'use client';
import { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Copy,
  Download,
  Expand,
  Grid2X2,
  Heart,
  Link2,
  LoaderCircle,
  Maximize,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { pages, BOOK, activities, asset } from '@/data/yearbook';
import { BookContext, PageDesign, QR } from './BookPage';
import { QuestionnaireContext, emptyAnswers, type Answers } from './Questionnaire';
import { Sun, Sprig } from './Decorations';
import Dialog from './Dialog';
import type { FlipbookHandle } from './Flipbook';
const Flipbook = dynamic(() => import('./Flipbook'), { ssr: false });
const STORAGE_KEY = 'pelita-ceria-yearbook-2026-answers';
type Modal = 'share' | 'video' | 'image' | 'focus' | null;
export default function YearbookViewer() {
  const viewer = useRef<HTMLDivElement>(null),
    stage = useRef<HTMLDivElement>(null),
    book = useRef<FlipbookHandle>(null),
    audio = useRef<HTMLAudioElement>(null),
    exportRoot = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0, mobile: false });
  const [current, setCurrent] = useState(0),
    [turning, setTurning] = useState(false),
    [thumbnails, setThumbnails] = useState(false),
    [sound, setSound] = useState(false),
    [full, setFull] = useState(false),
    [modal, setModal] = useState<Modal>(null),
    [focusPage, setFocusPage] = useState(0),
    [focusZoom, setFocusZoom] = useState(1),
    [copied, setCopied] = useState(false),
    [toast, setToast] = useState(''),
    [url, setUrl] = useState(''),
    [media, setMedia] = useState({ src: '', title: '' }),
    [videoIndex, setVideoIndex] = useState(0),
    [audioPlaying, setAudioPlaying] = useState(false),
    [answers, setAnswers] = useState<Answers>(emptyAnswers),
    [saved, setSaved] = useState(false),
    [formError, setFormError] = useState(''),
    [confetti, setConfetti] = useState(false),
    [exporting, setExporting] = useState(false),
    [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();
  // Hydrate browser-local state after SSR; browser APIs are unavailable during prerender.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(location.origin + location.pathname);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setAnswers({
          ...emptyAnswers,
          ...Object.fromEntries(
            Object.keys(emptyAnswers)
              .filter((k) => typeof parsed[k] === 'string')
              .map((k) => [k, parsed[k]]),
          ),
        });
        setSaved(true);
      }
    } catch {
      setFormError('Penyimpanan lokal tidak tersedia di browser ini.');
    }
    const hash = Number(new URLSearchParams(location.hash.slice(1)).get('page'));
    if (hash >= 1 && hash <= 20) setCurrent(hash - 1);
  }, []);
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    let frame = 0;
    const measure = () => {
      const { width: w, height: h } = element.getBoundingClientRect();
      if (w < 200 || h < 200) return;
      const mobile = w < 760;
      const width = Math.floor(
        Math.max(160, Math.min((w - (mobile ? 40 : 180)) / (mobile ? 1 : 2), (h - 44) * 0.75, 480)),
      );
      setDimensions((old) =>
        old.width === width && old.mobile === mobile
          ? old
          : { width, height: Math.round((width * 4) / 3), mobile },
      );
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [full]);
  useEffect(() => {
    const change = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', change);
    return () => document.removeEventListener('fullscreenchange', change);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 4500);
    return () => clearTimeout(id);
  }, [toast]);
  const go = useCallback((index: number) => {
    setThumbnails(false);
    book.current?.go(Math.max(0, Math.min(19, index)));
  }, []);
  const next = useCallback(() => book.current?.next(), []),
    prev = useCallback(() => book.current?.prev(), []);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        modal ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        (e.target as HTMLElement)?.isContentEditable
      )
        return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
      if (e.key === 'Home') {
        e.preventDefault();
        go(0);
      }
      if (e.key === 'End') {
        e.preventDefault();
        go(19);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [go, next, prev, modal]);
  const flipSound = useCallback(() => {
    if (!sound) return;
    try {
      const AudioCtx = window.AudioContext;
      const ac = new AudioCtx();
      const b = ac.createBuffer(1, ac.sampleRate * 0.2, ac.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++)
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      const source = ac.createBufferSource();
      source.buffer = b;
      const filter = ac.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1100;
      const gain = ac.createGain();
      gain.gain.value = 0.09;
      source.connect(filter).connect(gain).connect(ac.destination);
      source.start();
      source.onended = () => void ac.close();
    } catch {}
  }, [sound]);
  const onFlip = useCallback((index: number) => {
    setCurrent(index);
    if (audio.current) {
      audio.current.pause();
      setAudioPlaying(false);
    }
    setModal((m) => (m === 'video' ? null : m));
  }, []);
  const onState = useCallback(
    (state: string) => {
      setTurning(state !== 'read');
      if (state === 'flipping') flipSound();
    },
    [flipSound],
  );
  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (viewer.current?.requestFullscreen) await viewer.current.requestFullscreen();
      else {
        setFocusPage(current);
        setModal('focus');
        setToast('Focused reading is available on this browser.');
      }
    } catch {
      setFocusPage(current);
      setFocusZoom(1);
      setModal('focus');
      setToast('Your browser uses focused reading instead of fullscreen.');
    }
  };
  const setAnswer = useCallback((key: keyof Answers, value: string) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setSaved(false);
    setFormError('');
  }, []);
  const submit = useCallback(() => {
    if (Object.values(answers).some((v) => !v.trim())) {
      setFormError('Lengkapi kelima jawaban di halaman 16–17 terlebih dahulu.');
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
      setSaved(true);
      setFormError('');
      if (!reduced) {
        setConfetti(true);
        setTimeout(() => setConfetti(false), 3000);
      }
    } catch {
      setFormError('Jawaban belum tersimpan. Izinkan penyimpanan browser lalu coba lagi.');
    }
  }, [answers, reduced]);
  const playAudio = useCallback(() => {
    if (!audio.current) return;
    if (audio.current.paused) {
      audio.current
        .play()
        .then(() => setAudioPlaying(true))
        .catch(() => setToast('Audio could not play. Please try again.'));
    } else {
      audio.current.pause();
      setAudioPlaying(false);
    }
  }, []);
  const context = useMemo(
    () => ({
      go,
      image: (src: string, title: string) => {
        setMedia({ src, title });
        setModal('image');
      },
      video: (index: number) => {
        setVideoIndex(index);
        setModal('video');
      },
      audio: playAudio,
      audioPlaying,
      url,
      active: current,
      turning,
      mobile: dimensions.mobile,
    }),
    [go, playAudio, audioPlaying, url, current, turning, dimensions.mobile],
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${url}#page=${current + 1}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setToast('Select and copy the link below.');
    }
  };
  const download = async () => {
    if (exporting) return;
    setProgress(0);
    setExporting(true);
    try {
      await new Promise((r) => setTimeout(r, 450));
      const { exportYearbook } = await import('@/lib/pdf-export');
      if (!exportRoot.current) throw new Error('Please try the download again.');
      await exportYearbook(exportRoot.current, pages, url, setProgress);
      setToast('Your 20-page memory book is ready.');
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'PDF export failed. Please try again.');
    } finally {
      setExporting(false);
    }
  };
  const close = () => setModal(null);
  const isCover = current === 0 || current === 19;
  const indicator =
    isCover || dimensions.mobile
      ? `${String(current + 1).padStart(2, '0')}`
      : `${String(current + 1).padStart(2, '0')}–${String(Math.min(20, current + 2)).padStart(2, '0')}`;
  const focused = () => {
    setFocusPage(current);
    setFocusZoom(1);
    setModal('focus');
  };
  return (
    <QuestionnaireContext.Provider value={{ answers, setAnswer, submit, saved, error: formError }}>
      <BookContext.Provider value={context}>
        <div ref={viewer} className={`viewer ${full ? 'is-fullscreen' : ''}`}>
          <header className="topbar">
            <Link href="/" className="brand" aria-label="Our Little Memories home">
              <Sun />
              <span>
                little<span className="brand-second">memories</span>
                <span className="brand-dot">.</span>
              </span>
            </Link>
            <div className="book-meta">
              <span>{BOOK.school}</span>
              <i />
              <span>YEARBOOK {BOOK.year}</span>
            </div>
            <nav aria-label="Yearbook actions">
              <button
                className="top-action share-action"
                aria-label="Share yearbook"
                onClick={() => setModal('share')}
              >
                <Share2 size={17} />
                <span>Share</span>
              </button>
              <button className="download-button" onClick={download} disabled={exporting}>
                {exporting ? <LoaderCircle className="spin" size={16} /> : <Download size={16} />}
                <span>{exporting ? `Creating ${progress}/20` : 'Download PDF'}</span>
              </button>
              <button
                className="icon-button top-fullscreen"
                onClick={fullscreen}
                aria-label="Enter fullscreen"
              >
                <Expand size={19} />
              </button>
            </nav>
          </header>
          <section className="reader-heading">
            <span className="edition">
              <span /> THE KINDERGARTEN COLLECTION
            </span>
            <p>
              A little book of <em>very big memories.</em>
            </p>
            <span className="reader-heading-note">Made with love. Kept forever.</span>
          </section>
          <main className="reading-stage" ref={stage} aria-label="Interactive yearbook">
            <div className="ambient-sprig left">
              <Sprig />
            </div>
            <div className="ambient-sprig right">
              <Sprig />
            </div>
            <span className="ambient-star star-left">✧</span>
            <span className="ambient-star star-right">✧</span>
            <button
              className="outside-nav outside-prev"
              onClick={prev}
              disabled={current === 0}
              aria-label="Previous spread"
            >
              <ChevronLeft size={23} />
            </button>
            {dimensions.width > 0 ? (
              <div
                className={`book-position ${isCover ? 'closed-book' : ''}`}
                style={{
                  width: dimensions.width * (dimensions.mobile ? 1 : 2),
                  height: dimensions.height,
                  transform:
                    !dimensions.mobile && isCover
                      ? `translateX(${current === 0 ? -dimensions.width / 2 : dimensions.width / 2}px)`
                      : 'translateX(0)',
                }}
              >
                <Flipbook
                  ref={book}
                  {...dimensions}
                  initial={current}
                  reduced={Boolean(reduced)}
                  onFlip={onFlip}
                  onState={onState}
                />
              </div>
            ) : (
              <div className="book-loading">
                <Sun />
                <span>Opening our little story…</span>
              </div>
            )}
            <button
              className="outside-nav outside-next"
              onClick={next}
              disabled={current === 19}
              aria-label="Next spread"
            >
              <ChevronRight size={23} />
            </button>
          </main>
          <div className="reading-caption">
            {current === 0 ? (
              <>
                <span className="caption-line" />
                Every great adventure starts with a little turn.
                <span className="caption-line" />
              </>
            ) : (
              <>
                <span className="caption-line" />
                {pages[current].eyebrow.toLowerCase()}
                <span className="caption-line" />
              </>
            )}
          </div>
          <div className="toolbar-wrap">
            <nav className="viewer-toolbar" aria-label="Reading controls">
              <button
                className={thumbnails ? 'icon-button active' : 'icon-button'}
                aria-label="Browse all pages"
                aria-expanded={thumbnails}
                onClick={() => setThumbnails((x) => !x)}
              >
                <Grid2X2 size={18} />
              </button>
              <span className="toolbar-divider" />
              <button
                className="icon-button skip-button"
                aria-label="First page"
                onClick={() => go(0)}
                disabled={current === 0}
              >
                <ChevronsLeft size={18} />
              </button>
              <button
                className="icon-button"
                aria-label="Previous page"
                onClick={prev}
                disabled={current === 0}
              >
                <ChevronLeft size={20} />
              </button>
              <span className="page-indicator" aria-live="polite">
                <b>{indicator}</b>
                <span>/ 20</span>
              </span>
              <button
                className="icon-button"
                aria-label="Next page"
                onClick={next}
                disabled={current === 19}
              >
                <ChevronRight size={20} />
              </button>
              <button
                className="icon-button skip-button"
                aria-label="Last page"
                onClick={() => go(19)}
                disabled={current === 19}
              >
                <ChevronsRight size={18} />
              </button>
              <span className="toolbar-divider" />
              <button
                className="icon-button zoom-out"
                aria-label="Zoom out in focused reading"
                onClick={() => {
                  focused();
                  setFocusZoom(0.8);
                }}
              >
                <Minus size={17} />
              </button>
              <button className="zoom-level" onClick={focused} aria-label="Open focused reading">
                100%
              </button>
              <button className="icon-button" onClick={focused} aria-label="Zoom in">
                <Plus size={18} />
              </button>
              <span className="toolbar-divider" />
              <button
                className={`icon-button ${sound ? 'active' : ''}`}
                onClick={() => setSound((x) => !x)}
                aria-label={sound ? 'Turn page sound off' : 'Turn page sound on'}
                aria-pressed={sound}
              >
                {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              <button
                className="icon-button toolbar-fullscreen"
                aria-label={full ? 'Exit fullscreen' : 'Fullscreen reading'}
                onClick={fullscreen}
              >
                <Maximize size={17} />
              </button>
            </nav>
            <p className="gesture-hint">
              <span>Drag a corner to turn a page</span>
              <span>·</span>
              <span>
                or use <kbd>←</kbd> <kbd>→</kbd>
              </span>
            </p>
          </div>
          <footer className="viewer-footer">
            <span>
              A keepsake from <b>TK Pelita Ceria</b>
            </span>
            <span>
              <Heart size={12} /> Little moments. Lifelong memories.
            </span>
            <span className="demo-label">Illustrated demo · Fictional school & students</span>
          </footer>
          <AnimatePresence>
            {thumbnails && (
              <motion.aside
                className="thumbnail-drawer"
                initial={{ y: 260, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 260, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
              >
                <div className="drawer-heading">
                  <div>
                    <BookOpen size={18} />
                    <h2>Every little chapter</h2>
                    <span>20 pages of us</span>
                  </div>
                  <button
                    className="icon-button"
                    aria-label="Close page overview"
                    onClick={() => setThumbnails(false)}
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="thumbnail-strip">
                  {pages.map((p, index) => (
                    <div
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          go(index);
                        }
                      }}
                      className={`thumbnail ${current === index ? 'selected' : ''}`}
                      key={p.id}
                      onClick={() => go(index)}
                      aria-label={`Go to page ${p.id}: ${p.title}`}
                    >
                      <div className="thumbnail-preview">
                        <div inert>
                          <PageDesign page={p} staticMode />
                        </div>
                      </div>
                      <span>
                        {String(p.id).padStart(2, '0')} <b>{p.title}</b>
                      </span>
                    </div>
                  ))}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
          {modal === 'share' && (
            <Dialog title="A memory worth sharing" onClose={close}>
              <p>Send a little piece of our year to someone you love.</p>
              <div className="share-qr">
                <QR value={`${url}#page=${current + 1}`} />
                <span className="handwritten">Scan for a little nostalgia ♡</span>
              </div>
              <label className="share-link">
                <Link2 size={17} />
                <input
                  aria-label="Yearbook share link"
                  readOnly
                  value={`${url}#page=${current + 1}`}
                  onFocus={(e) => e.target.select()}
                />
                <button className="icon-button" onClick={copy} aria-label="Copy yearbook link">
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </label>
              <div className="share-options">
                <button onClick={copy}>
                  {copied ? <Check size={18} /> : <Copy size={18} />}{' '}
                  {copied ? 'Copied!' : 'Copy link'}
                </button>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://wa.me/?text=${encodeURIComponent(`Our Little Memories — ${url}#page=${current + 1}`)}`}
                >
                  <MessageCircle size={18} /> WhatsApp
                </a>
                {typeof navigator !== 'undefined' && Boolean(navigator.share) && (
                  <button
                    onClick={async () => {
                      try {
                        await navigator.share({
                          title: BOOK.title,
                          url: `${url}#page=${current + 1}`,
                        });
                      } catch (e) {
                        if ((e as Error).name !== 'AbortError')
                          setToast('Sharing is unavailable. Use Copy link instead.');
                      }
                    }}
                  >
                    <Share2 size={18} /> More
                  </button>
                )}
              </div>
              <p className="dialog-note">
                Sharing this link opens the illustrated demo. Your questionnaire answers stay on
                this device.
              </p>
            </Dialog>
          )}
          {modal === 'video' && (
            <Dialog
              title={videoIndex === 0 ? 'A day full of little wonders' : 'Our graduation story'}
              onClose={close}
              className="media-dialog"
            >
              <video
                key={videoIndex}
                controls
                playsInline
                preload="metadata"
                poster={asset(videoIndex === 0 ? 'scene-1' : 'scene-6')}
              >
                <source
                  src={
                    videoIndex === 0
                      ? '/yearbook/videos/memory.mp4'
                      : '/yearbook/videos/graduation.mp4'
                  }
                  type="video/mp4"
                />
                <track
                  kind="captions"
                  src="/yearbook/videos/captions.vtt"
                  srcLang="en"
                  label="English"
                  default
                />
              </video>
              <p>Original illustrated demo film · No real student footage.</p>
            </Dialog>
          )}
          {modal === 'image' && (
            <Dialog title={media.title} onClose={close} className="media-dialog">
              <img className="lightbox-image" src={media.src} alt={media.title} />
              <div className="gallery-nav">
                <button
                  onClick={() => {
                    const n = activities.findIndex((a) => asset(a.asset) === media.src);
                    const a = activities[(n + activities.length - 1) % activities.length];
                    setMedia({ src: asset(a.asset), title: a.caption });
                  }}
                >
                  <ArrowLeft size={17} /> Previous memory
                </button>
                <button
                  onClick={() => {
                    const n = activities.findIndex((a) => asset(a.asset) === media.src);
                    const a = activities[(n + 1) % activities.length];
                    setMedia({ src: asset(a.asset), title: a.caption });
                  }}
                >
                  Next memory <ArrowRight size={17} />
                </button>
              </div>
              <p>Original illustration · All characters are fictional.</p>
            </Dialog>
          )}
          {modal === 'focus' && (
            <Dialog title="A closer look" onClose={close} className="focus-dialog">
              <div className="focus-controls">
                <button
                  className="icon-button"
                  aria-label="Previous focused page"
                  disabled={focusPage === 0}
                  onClick={() => setFocusPage((p) => p - 1)}
                >
                  <ChevronLeft />
                </button>
                <span>Page {focusPage + 1} of 20</span>
                <button
                  className="icon-button"
                  aria-label="Next focused page"
                  disabled={focusPage === 19}
                  onClick={() => setFocusPage((p) => p + 1)}
                >
                  <ChevronRight />
                </button>
                <span className="toolbar-divider" />
                <button
                  className="icon-button"
                  aria-label="Decrease zoom"
                  onClick={() => setFocusZoom((z) => Math.max(0.6, z - 0.2))}
                >
                  <Minus />
                </button>
                <span>{Math.round(focusZoom * 100)}%</span>
                <button
                  className="icon-button"
                  aria-label="Increase zoom"
                  onClick={() => setFocusZoom((z) => Math.min(2, z + 0.2))}
                >
                  <Plus />
                </button>
              </div>
              <div className="focus-scroll">
                <div style={{ width: 480 * focusZoom, height: 640 * focusZoom, flexShrink: 0 }}>
                  <div
                    style={{
                      width: 480,
                      height: 640,
                      transform: `scale(${focusZoom})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <PageDesign page={pages[focusPage]} />
                  </div>
                </div>
              </div>
            </Dialog>
          )}
          {toast && (
            <div className="toast" role="status">
              {toast}
              <button aria-label="Dismiss notification" onClick={() => setToast('')}>
                <X size={15} />
              </button>
            </div>
          )}
          {confetti && (
            <div className="confetti" aria-hidden="true">
              {Array.from({ length: 48 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: `${(i * 37) % 100}%`,
                    background: ['#d8b469', '#9cad8c', '#c78f7c', '#a8bec7'][i % 4],
                    animationDelay: `${(i % 8) * 0.08}s`,
                    transform: `rotate(${i * 31}deg)`,
                  }}
                />
              ))}
            </div>
          )}
          <audio
            ref={audio}
            src="/yearbook/audio/classroom.mp3"
            preload="none"
            onEnded={() => setAudioPlaying(false)}
          />
          {exporting && (
            <div className="export-pages" ref={exportRoot} aria-hidden="true">
              {pages.map((p) => (
                <PageDesign key={p.id} page={p} staticMode />
              ))}
            </div>
          )}
        </div>
      </BookContext.Provider>
    </QuestionnaireContext.Provider>
  );
}

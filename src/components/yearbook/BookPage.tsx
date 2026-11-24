'use client';
import { forwardRef, createContext, useContext, useEffect, useState } from 'react';
import { Play, Volume2, Pause, Heart } from 'lucide-react';
import { asset, activities, BOOK, students, type YearbookPage } from '@/data/yearbook';
import { Sun, Sprig, Rainbow, Sparkle } from './Decorations';
import { Questionnaire } from './Questionnaire';
export const BookContext = createContext<{
  go: (index: number) => void;
  image: (src: string, title: string) => void;
  video: (index: number) => void;
  audio: () => void;
  audioPlaying: boolean;
  url: string;
  active: number;
  turning: boolean;
  mobile: boolean;
}>({
  go: () => {},
  image: () => {},
  video: () => {},
  audio: () => {},
  audioPlaying: false,
  url: '',
  active: 0,
  turning: false,
  mobile: false,
});
export function QR({ value }: { value: string }) {
  const [src, setSrc] = useState('');
  useEffect(() => {
    if (value)
      import('qrcode')
        .then((q) =>
          q.toDataURL(value, {
            width: 180,
            margin: 1,
            color: { dark: '#435c4b', light: '#fffaf0' },
          }),
        )
        .then(setSrc)
        .catch(() => {});
  }, [value]);
  return src ? (
    <img className="qr-code" src={src} alt="QR code to open the digital memory" />
  ) : (
    <span className="qr-code" />
  );
}
function Picture({
  name,
  caption,
  className = '',
  staticMode = false,
}: {
  name: string;
  caption?: string;
  className?: string;
  staticMode?: boolean;
}) {
  const { image } = useContext(BookContext);
  return (
    <button
      type="button"
      disabled={staticMode}
      className={`picture ${className}`}
      onClick={() => image(asset(name), caption || 'Our little memories')}
    >
      <img
        src={asset(name)}
        alt={caption || 'Original illustration of our fictional class'}
        draggable={false}
      />
      {caption && <span>{caption}</span>}
    </button>
  );
}
function Cover() {
  return (
    <>
      <div className="cover-top">
        <Sun />
        <p>
          {BOOK.school}
          <span>CLASS OF 2026</span>
        </p>
      </div>
      <span className="cover-star star-one">✧</span>
      <span className="cover-star star-two">✦</span>
      <h1 className="cover-title">
        <span>OUR LITTLE</span>
        <strong>Memories</strong>
      </h1>
      <p className="cover-subtitle">Small Steps, Big Dreams</p>
      <div className="cover-art">
        <img
          src={asset('cover')}
          alt="Five illustrated kindergarten friends under a rainbow"
          draggable={false}
        />
      </div>
      <div className="cover-bottom">
        <span>THE KINDERGARTEN YEARS</span>
        <span>2025 — 2026</span>
      </div>
      <Sprig className="cover-sprig" />
    </>
  );
}
export function PageDesign({
  page,
  staticMode = false,
}: {
  page: YearbookPage;
  staticMode?: boolean;
}) {
  const ctx = useContext(BookContext);
  const i = page.id - 1;
  const active =
    !staticMode &&
    !ctx.turning &&
    (ctx.active === i ||
      (!ctx.mobile && ctx.active > 0 && ctx.active < 19 && ctx.active + 1 === i));
  const heading = (
    <header className="page-heading">
      <p className="eyebrow">{page.eyebrow}</p>
      <h2>{page.title}</h2>
    </header>
  );
  let content: React.ReactNode;
  switch (page.kind) {
    case 'cover':
      content = <Cover />;
      break;
    case 'welcome':
      content = (
        <>
          <Rainbow />
          {heading}
          <p className="handwritten welcome-intro">Dear little dreamers,</p>
          <p>
            Somewhere between our first shy hellos and our biggest belly laughs, we made a thousand
            tiny memories.
          </p>
          <p>
            We learned our letters, shared our crayons, grew a little braver, and found friends who
            made every day feel like sunshine.
          </p>
          <p>
            This book is a little home for those moments. A place to remember how small we were, how
            much we grew, and how wonderfully our story began.
          </p>
          <p className="handwritten signature">
            With all our love,
            <br />
            Your Pelita Ceria family ♡
          </p>
          <div className="welcome-bottom">
            <Sprig />
            <span>
              Keep these days
              <br />
              close to your heart.
            </span>
          </div>
          {active && <Sparkle />}
        </>
      );
      break;
    case 'contents':
      content = (
        <>
          {heading}
          <p className="handwritten contents-note">Every page holds a little piece of us.</p>
          <div className="contents-list">
            {[
              { n: 4, label: 'The hearts behind our days', sub: 'Our principal & teachers' },
              { n: 6, label: 'A class full of sunshine', sub: 'Our class & little dreamers' },
              { n: 12, label: 'The good old little days', sub: 'Our favorite adventures' },
              { n: 14, label: 'Memories in motion', sub: 'Watch our stories come alive' },
              { n: 16, label: 'A time capsule of you', sub: 'Leave a little memory' },
              { n: 18, label: 'Ready for the world', sub: 'Graduation & goodbyes' },
            ].map((x) => (
              <button disabled={staticMode} key={x.n} onClick={() => ctx.go(x.n - 1)}>
                <span>
                  <strong>{x.label}</strong>
                  <small>{x.sub}</small>
                </span>
                <span className="contents-number">{String(x.n).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <Rainbow />
          <p className="tiny-note">Tap a chapter to begin exploring.</p>
        </>
      );
      break;
    case 'principal':
      content = (
        <>
          {heading}
          <Picture
            name="portrait-8"
            caption="Ibu Ratna Puspita · Principal"
            className="principal-photo"
            staticMode={staticMode}
          />
          <blockquote>
            “Every child is a different kind of flower. Together, they make this world a beautiful
            garden.”
          </blockquote>
          <p>
            To our wonderful graduates: thank you for filling our school with curiosity, courage,
            and kindness. May you always find joy in learning and magic in the everyday.
          </p>
          <p className="handwritten signature">
            So proud of you,
            <br />
            Ibu Ratna
          </p>
          <Sprig className="corner-sprig" />
        </>
      );
      break;
    case 'teachers':
      content = (
        <>
          {heading}
          <div className="teacher-row">
            <Picture name="portrait-9" caption="Ibu Maya" staticMode={staticMode} />
            <div>
              <h3>Maya Kusuma</h3>
              <p className="eyebrow">CLASS TEACHER</p>
              <p>“Keep asking your wonderful questions. The world needs your curiosity!”</p>
              <span className="handwritten">With a big hug, Bu Maya</span>
            </div>
          </div>
          <div className="teacher-row reverse">
            <Picture name="portrait-10" caption="Ibu Rani" staticMode={staticMode} />
            <div>
              <h3>Rani Permata</h3>
              <p className="eyebrow">ASSISTANT TEACHER</p>
              <p>“Be kind, be brave, and always remember how special you are.”</p>
              <span className="handwritten">Always cheering for you!</span>
            </div>
          </div>
          <button disabled={staticMode} className="audio-note" onClick={ctx.audio}>
            {ctx.audioPlaying ? <Pause size={20} /> : <Volume2 size={20} />}
            <span>
              A little melody from our classroom<small>Original demo music · 12 seconds</small>
            </span>
          </button>
        </>
      );
      break;
    case 'class':
      content = (
        <>
          {heading}
          <Picture
            name="scene-0"
            caption="Our happy place, our little family."
            className="class-photo"
            staticMode={staticMode}
          />
          <div className="class-caption">
            <span className="handwritten">Kelas B — Bintang</span>
            <Sun />
          </div>
          <p>
            Eight little stars, two caring teachers, and a whole year of discovering the world
            together.
          </p>
          <div className="class-facts">
            <span>
              <strong>8</strong> little dreamers
            </span>
            <span>
              <strong>1</strong> wonderful year
            </span>
            <span>
              <strong>∞</strong> happy memories
            </span>
          </div>
          <p className="tiny-note">Guided with love by Ibu Maya & Ibu Rani</p>
        </>
      );
      break;
    case 'friends':
      content = (
        <>
          {heading}
          <div className="friends-grid">
            {students.map((s, n) => (
              <button
                disabled={staticMode}
                key={s.name}
                onClick={() => ctx.go(7 + Math.floor(n / 2))}
              >
                <img src={asset(`portrait-${n}`)} alt={`Illustrated portrait of ${s.nickname}`} />
                <span>{s.nickname}</span>
                <small>{s.dream}</small>
              </button>
            ))}
          </div>
          <p className="handwritten centered">Different little stars. One beautiful sky.</p>
          <p className="tiny-note centered">Tap a friend to meet their big dreams.</p>
        </>
      );
      break;
    case 'profiles':
      content = (
        <>
          {heading}
          <div className="profiles">
            {students.slice((page.group || 0) * 2, (page.group || 0) * 2 + 2).map((s, n) => {
              const idx = (page.group || 0) * 2 + n;
              return (
                <section className={`student student-${n}`} key={s.name}>
                  <div className="student-top">
                    <Picture
                      name={`portrait-${idx}`}
                      caption={s.nickname}
                      staticMode={staticMode}
                    />
                    <div>
                      <span className="eyebrow">HELLO, I’M</span>
                      <h3>{s.name}</h3>
                      <span className="dream-label">Future {s.dream.toLowerCase()}</span>
                      <p className="student-quote">“{s.quote}”</p>
                    </div>
                  </div>
                  <dl>
                    <div>
                      <dt>Favorite food</dt>
                      <dd>{s.food}</dd>
                    </div>
                    <div>
                      <dt>Favorite color</dt>
                      <dd>{s.color}</dd>
                    </div>
                    <div>
                      <dt>I love</dt>
                      <dd>{s.hobby}</dd>
                    </div>
                  </dl>
                  <p className="student-memory">
                    <Heart size={12} /> {s.memory}
                  </p>
                </section>
              );
            })}
          </div>
        </>
      );
      break;
    case 'activities':
      content = (
        <>
          {heading}
          <div className={`activity-collage collage-${page.group}`}>
            {activities.slice((page.group || 0) * 3, (page.group || 0) * 3 + 3).map((a, n) => (
              <Picture
                key={a.title}
                name={a.asset}
                caption={a.caption}
                className={`collage-photo photo-${n}`}
                staticMode={staticMode}
              />
            ))}
          </div>
          <p className="handwritten centered">
            We didn’t know we were making memories.
            <br />
            We just knew we were having fun.
          </p>
        </>
      );
      break;
    case 'video':
      content = (
        <>
          {heading}
          <p className="handwritten video-note">Some memories deserve a replay.</p>
          <button
            disabled={staticMode}
            className="video-poster"
            onClick={() => ctx.video(page.group || 0)}
          >
            <img src={asset(page.asset!)} alt="Illustrated memory film poster" />
            {!staticMode && (
              <span className="play-icon">
                <Play fill="currentColor" size={28} />
              </span>
            )}
            <span className="video-duration">0:08</span>
          </button>
          <h3>{page.group === 0 ? 'A day full of little wonders' : 'Our graduation story'}</h3>
          <p>
            {page.group === 0
              ? 'From playground giggles to big discoveries — a small keepsake of the joy we shared.'
              : 'The littlest gowns, the biggest smiles. Here’s to everything we learned and everything still to come.'}
          </p>
          <div className="qr-note">
            <QR
              value={
                ctx.url
                  ? `${new URL(page.group === 1 ? '/yearbook/videos/graduation.mp4' : '/yearbook/videos/memory.mp4', ctx.url)}`
                  : ''
              }
            />
            <span className="handwritten">
              Scan to keep
              <br />
              the magic playing!<small>Original illustrated demo film</small>
            </span>
          </div>
          <Sprig className="corner-sprig" />
        </>
      );
      break;
    case 'questions':
      content = (
        <>
          {heading}
          <Questionnaire part={page.group || 0} staticMode={staticMode} />
          {page.group === 0 && !staticMode && (
            <button className="text-button" onClick={() => ctx.go(16)}>
              Continue to your little wish · page 17
            </button>
          )}
          {staticMode && <QR value={`${ctx.url}#page=16`} />}
        </>
      );
      break;
    case 'graduation':
      content = (
        <>
          {heading}
          <Picture
            name="scene-6"
            caption="We did it! · June 2026"
            className="graduation-photo"
            staticMode={staticMode}
          />
          <p className="handwritten graduation-note">Tiny caps. Giant dreams.</p>
          <p className="centered">
            You came in holding our hands.
            <br />
            You leave ready to reach for the stars.
          </p>
          <blockquote>
            “You are braver than you think,
            <br />
            kinder than you know,
            <br />
            and ready for wonderful things.”
          </blockquote>
          <div className="graduation-stars">
            ✦ <span>CLASS OF 2026</span> ✦
          </div>
        </>
      );
      break;
    case 'farewell':
      content = (
        <>
          {heading}
          <p className="handwritten welcome-intro">Our dear little ones,</p>
          <p>
            One day, your school shoes will be bigger, your books will be heavier, and your dreams
            will reach even further.
          </p>
          <p>
            But here, in these pages, you’ll always be our little stars — running to class with
            stories to tell and hugs to share.
          </p>
          <p>
            Take your kindness with you. Take your curiosity. And know that a little piece of our
            hearts goes wherever you go.
          </p>
          <div className="farewell-collage">
            <Picture name="scene-1" caption="All the little joys…" staticMode={staticMode} />
            <Picture name="scene-0" caption="…forever in our hearts." staticMode={staticMode} />
          </div>
          <p className="handwritten signature">
            With love, always.
            <br />
            Ibu Maya & Ibu Rani ♡
          </p>
          {active && <Sparkle />}
        </>
      );
      break;
    case 'back':
      content = (
        <>
          <div className="back-brand">
            <Sun />
            <h3>TK Pelita Ceria</h3>
            <span>GROWING WITH LOVE</span>
          </div>
          <Rainbow />
          <h2 className="back-quote">{page.title}</h2>
          <p className="handwritten">Thank you for being part of our story.</p>
          <QR value={ctx.url} />
          <p className="tiny-note">A little book. A lifetime of memories.</p>
          <p className="back-year">2025 / 2026</p>
          <Sprig className="back-sprig" />
        </>
      );
      break;
  }
  return (
    <article
      className={`page-design theme-${page.theme} kind-${page.kind} ${active ? 'page-active' : ''} ${staticMode ? 'static-page' : ''}`}
      data-page-design={page.id}
    >
      <div className="paper-grain" />
      {content}
      {!['cover', 'back'].includes(page.kind) && (
        <footer className="page-footer">
          <span>TK PELITA CERIA · OUR LITTLE MEMORIES</span>
          <span>{String(page.id).padStart(2, '0')}</span>
        </footer>
      )}
    </article>
  );
}
const BookPage = forwardRef<HTMLDivElement, { page: YearbookPage }>(({ page }, ref) => (
  <div
    ref={ref}
    className={`book-page ${['cover', 'back'].includes(page.kind) ? 'hardcover' : ''}`}
    data-density={['cover', 'back'].includes(page.kind) ? 'hard' : 'soft'}
  >
    <div className="page-scale">
      <PageDesign page={page} />
    </div>
  </div>
));
BookPage.displayName = 'BookPage';
export default BookPage;

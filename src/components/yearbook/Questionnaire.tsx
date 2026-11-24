'use client';
import { createContext, useContext } from 'react';
export interface Answers {
  activity: string;
  dream: string;
  memory: string;
  feeling: string;
  message: string;
}
export const emptyAnswers: Answers = {
  activity: '',
  dream: '',
  memory: '',
  feeling: '',
  message: '',
};
export const QuestionnaireContext = createContext<{
  answers: Answers;
  setAnswer: (key: keyof Answers, value: string) => void;
  submit: () => void;
  saved: boolean;
  error: string;
}>({ answers: emptyAnswers, setAnswer: () => {}, submit: () => {}, saved: false, error: '' });
export function Questionnaire({
  part,
  staticMode = false,
}: {
  part: number;
  staticMode?: boolean;
}) {
  const { answers, setAnswer, submit, saved, error } = useContext(QuestionnaireContext);
  const input = (key: keyof Answers, label: string, multiline = false) => (
    <label className="question">
      <span>{label}</span>
      {staticMode ? (
        <div className="writing-lines" />
      ) : multiline ? (
        <textarea
          maxLength={500}
          value={answers[key]}
          onChange={(e) => setAnswer(key, e.target.value)}
          placeholder="Ceritakan di sini…"
        />
      ) : (
        <input
          maxLength={100}
          value={answers[key]}
          onChange={(e) => setAnswer(key, e.target.value)}
          placeholder="Tuliskan mimpimu…"
        />
      )}
    </label>
  );
  return (
    <div
      className="questionnaire"
      lang="id"
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      {part === 0 ? (
        <>
          <p className="handwritten form-note">Tidak ada jawaban yang salah. Jadilah dirimu!</p>
          <fieldset>
            <legend>1. Apa kegiatan favoritmu di sekolah?</legend>
            <div className="choice-grid">
              {['🎨 Menggambar', '🌱 Bermain di luar', '📖 Membaca', '🎵 Bernyanyi'].map((x) => (
                <button
                  type="button"
                  key={x}
                  disabled={staticMode}
                  aria-pressed={answers.activity === x}
                  className={!staticMode && answers.activity === x ? 'selected' : ''}
                  onClick={() => setAnswer('activity', x)}
                >
                  {x}
                </button>
              ))}
            </div>
          </fieldset>
          {input('dream', '2. Apa cita-citamu?')}
          {input('memory', '3. Kenangan paling seru bersama teman?', true)}
        </>
      ) : (
        <>
          <fieldset>
            <legend>4. Bagaimana perasaanmu saat lulus?</legend>
            <div className="feeling-choices">
              {['😊 Senang', '🥹 Terharu', '🤩 Semangat'].map((x) => (
                <button
                  key={x}
                  disabled={staticMode}
                  type="button"
                  aria-pressed={answers.feeling === x}
                  className={!staticMode && answers.feeling === x ? 'selected' : ''}
                  onClick={() => setAnswer('feeling', x)}
                >
                  <b>{x.split(' ')[0]}</b>
                  {x.split(' ')[1]}
                </button>
              ))}
            </div>
          </fieldset>
          {input('message', '5. Pesan untuk guru dan teman-temanmu', true)}
          <p className="handwritten form-note">Pesan kecilmu akan jadi kenangan besar.</p>
          {!staticMode && (
            <>
              <button className="save-answer" onClick={submit}>
                {saved ? '✓ Kenangan tersimpan' : 'Simpan kenanganku'} <span>♡</span>
              </button>
              <p className={error ? 'form-error' : 'storage-note'} role="status">
                {error ||
                  (saved
                    ? 'Tersimpan! Kamu dapat mengubah jawaban kapan saja.'
                    : 'Jawaban hanya disimpan di browser ini untuk demo.')}
              </p>
            </>
          )}
        </>
      )}
      {staticMode && (
        <p className="storage-note">Isi cerita kecilmu di yearbook digital melalui kode QR.</p>
      )}
    </div>
  );
}

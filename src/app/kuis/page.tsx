'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
  XOctagon,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '@/lib/mock-data';

export default function KuisPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'FAKTA' | 'HOAKS' | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;

  const handleAnswer = (choice: 'FAKTA' | 'HOAKS') => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(choice);
    if (choice === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  };

  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1 text-sm font-bold text-blue-950">
          <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Simulasi Literasi Digital (Tanpa Menyimpan Identitas)</span>
        </div>
        <h1 className="mb-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
          Kuis Interaktif: Fakta atau Hoaks?
        </h1>
        <p className="text-base text-slate-700">
          Uji kemampuan Anda mengenali pesan berantai dan informasi palsu yang sering
          beredar di masyarakat.
        </p>
      </header>

      {finished ? (
        <section
          aria-live="polite"
          className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
            <Award className="h-9 w-9" aria-hidden="true" />
          </div>
          <h2 className="mb-2 text-2xl font-extrabold text-slate-950">
            Kuis Selesai!
          </h2>
          <p className="mb-4 text-lg font-semibold text-slate-800">
            Skor Anda: <span className="text-blue-900">{score} dari {totalQuestions}</span> ({percentage}%)
          </p>
          <p className="mx-auto mb-7 max-w-xl text-base text-slate-700">
            {percentage >= 80
              ? 'Hebat! Anda sudah sangat cermat dalam membedakan fakta dan hoaks. Terus sebarkan kebiasaan Saring Sebelum Sharing di grup keluarga.'
              : percentage >= 50
              ? 'Cukup baik! Tetap waspada terhadap pesan yang memicu kepanikan atau meminta data pribadi seperti kode OTP.'
              : 'Jangan berkecil hati! Yuk baca modul literasi digital kami agar semakin terlatih mengenali ciri-ciri hoaks.'}
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-900 px-5 py-3 text-base font-bold text-white hover:bg-blue-800"
            >
              <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Ulangi Kuis</span>
            </button>
            <Link
              href="/literasi"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-5 py-3 text-base font-bold text-slate-800 hover:bg-slate-100"
            >
              <span>Baca Modul Literasi</span>
            </Link>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {/* Indikator Progres */}
          <div className="mb-5 flex items-center justify-between gap-4">
            <span className="text-sm font-bold text-slate-700">
              Soal {currentIndex + 1} dari {totalQuestions}
            </span>
            <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {currentQuestion.category}
            </span>
          </div>

          <div className="mb-6 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-blue-900 transition-all"
              style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>

          <h2 className="mb-3 text-lg font-bold text-slate-950">
            {currentQuestion.caseTitle}
          </h2>

          <div className="mb-6 rounded-xl border-l-4 border-blue-800 bg-slate-50 p-4 text-base leading-relaxed text-slate-900">
            &ldquo;{currentQuestion.claimText}&rdquo;
          </div>

          {/* Pilihan Jawaban */}
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={selectedAnswer !== null}
              onClick={() => handleAnswer('FAKTA')}
              className={`inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 px-5 py-3 text-base font-bold transition-colors ${
                selectedAnswer === null
                  ? 'border-emerald-700 bg-white text-emerald-900 hover:bg-emerald-50'
                  : currentQuestion.correctAnswer === 'FAKTA'
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : selectedAnswer === 'FAKTA'
                  ? 'border-red-700 bg-red-100 text-red-900'
                  : 'border-slate-200 bg-slate-50 text-slate-400'
              }`}
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>FAKTA (Benar)</span>
            </button>

            <button
              type="button"
              disabled={selectedAnswer !== null}
              onClick={() => handleAnswer('HOAKS')}
              className={`inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 px-5 py-3 text-base font-bold transition-colors ${
                selectedAnswer === null
                  ? 'border-red-700 bg-white text-red-900 hover:bg-red-50'
                  : currentQuestion.correctAnswer === 'HOAKS'
                  ? 'border-red-700 bg-red-700 text-white'
                  : selectedAnswer === 'HOAKS'
                  ? 'border-red-700 bg-red-100 text-red-900'
                  : 'border-slate-200 bg-slate-50 text-slate-400'
              }`}
            >
              <XOctagon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>HOAKS (Salah)</span>
            </button>
          </div>

          {/* Umpan Balik Langsung */}
          {selectedAnswer !== null && (
            <div
              role="status"
              className={`mt-6 rounded-xl border p-5 ${
                selectedAnswer === currentQuestion.correctAnswer
                  ? 'border-emerald-400 bg-emerald-50'
                  : 'border-amber-400 bg-amber-50'
              }`}
            >
              <div className="mb-2 flex items-center gap-2 font-extrabold text-slate-950">
                <ShieldCheck className="h-5 w-5 shrink-0 text-blue-900" aria-hidden="true" />
                <span>
                  {selectedAnswer === currentQuestion.correctAnswer
                    ? 'Jawaban Anda Tepat!'
                    : `Kurang Tepat — Jawaban yang benar adalah ${currentQuestion.correctAnswer}`}
                </span>
              </div>
              <p className="mb-2 text-base leading-relaxed text-slate-800">
                {currentQuestion.explanation}
              </p>
              <p className="text-xs font-semibold text-slate-600">
                Rujukan: {currentQuestion.sourceHint}
              </p>

              <button
                type="button"
                onClick={handleNext}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-blue-900 px-5 py-3 text-base font-bold text-white hover:bg-blue-800"
              >
                {currentIndex + 1 < totalQuestions
                  ? 'Lanjut ke Soal Berikutnya'
                  : 'Lihat Skor Akhir'}
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

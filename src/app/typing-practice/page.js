"use client";

import React, { useState } from "react";
import Link from "next/link";
import TypingApp from "../components/TypingApp";
import FaqAccordion from "../components/FaqAccordion";

const drills = [
  {
    id: "home",
    title: "Home Row",
    eyebrow: "Start here",
    keys: "A S D F   J K L ;",
    description: "Build a steady foundation with the keys your fingers return to most often.",
    practiceText: "asdf jkl; fall ask dad glad",
    mode: "easy",
    duration: 60,
    time: "1 min",
  },
  {
    id: "top",
    title: "Top Row",
    eyebrow: "Build reach",
    keys: "Q W E R T Y U I O P",
    description: "Practise reaching up from the home row, then bring your fingers back.",
    practiceText: "type write quiet poet",
    mode: "medium",
    duration: 180,
    time: "3 min",
  },
  {
    id: "bottom",
    title: "Bottom Row",
    eyebrow: "Improve control",
    keys: "Z X C V B N M , . /",
    description: "Get comfortable with lower-row reaches and common letter combinations.",
    practiceText: "zxcv bnm, zxcv. bnm/",
    mode: "medium",
    duration: 180,
    time: "3 min",
  },
  {
    id: "numbers",
    title: "Numbers & Symbols",
    eyebrow: "Level up",
    keys: "1 2 3 4 5 6 7 8 9 0  ! @ # $ %",
    description: "Practise the number row and common symbols at a pace that feels accurate.",
    practiceText: "12345 67890 !@#$%",
    mode: "hard",
    duration: 300,
    time: "5 min",
  },
];

const durationOptions = [
  { seconds: 60, label: "1 min" },
  { seconds: 180, label: "3 min" },
  { seconds: 300, label: "5 min" },
  { seconds: 600, label: "10 min" },
];

const fingerMap = [
  { finger: "Pinky", left: "Q A Z 1", right: "P ; / 0" },
  { finger: "Ring finger", left: "W S X 2", right: "O L . 9" },
  { finger: "Middle finger", left: "E D C 3", right: "I K , 8" },
  { finger: "Index finger", left: "R F V 4 and T G B 5", right: "U J M 7 and Y H N 6" },
  { finger: "Thumb", left: "Space bar", right: "Space bar" },
];

export default function TypingPracticePage() {
  const [selectedDrill, setSelectedDrill] = useState("home");
  const [selectedDuration, setSelectedDuration] = useState(null);

  const practiceFaqs = [
    {
      question: "How is typing practice different from a typing test?",
      answer: "A typing test gives you a timed result. A focused drill lets you repeat selected keys or patterns, so you can work on the areas that need attention before checking your overall speed."
    },
    {
      question: "Which keyboard row should I practise first?",
      answer: "The home row is a useful starting point because the small F and J markers help you position your hands. Once it feels familiar, move to the top row, bottom row, and numbers."
    },
    {
      question: "How long should I practise each day?",
      answer: "Choose a short session that fits your schedule and feels comfortable. Consistency matters more than forcing a long session. Take breaks if your hands feel tired or strained."
    },
    {
      question: "Is Speedy Type typing practice free?",
      answer: "Yes. You can use the typing drills and tests free in your browser. Your results are saved locally on your device."
    },
    {
      question: "What is touch typing?",
      answer: "Touch typing means typing without looking at the keyboard. Each finger has a set of keys, and the F and J bumps help you find the home-row position."
    },
    {
      question: "Should I focus on speed or accuracy?",
      answer: "Start by making your keystrokes accurate and controlled. Review WPM and accuracy together, then gradually increase your pace while keeping mistakes in check."
    }
  ];

  const currentDrillData = drills.find((drill) => drill.id === selectedDrill) || drills[0];
  const practiceDuration = selectedDuration ?? currentDrillData.duration;

  return (
    <main className="w-full overflow-hidden bg-slate-50 text-slate-900">
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-32 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="absolute -right-20 top-20 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.22) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
        </div>
        <div className="mx-auto grid w-[min(1180px,calc(100%-36px))] items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-cyan-100">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              FREE ONLINE TYPING PRACTICE
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Type with confidence.
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent">One focused drill at a time.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Practise touch typing with focused keyboard-row exercises. Build accuracy, get comfortable with every key, and track your words per minute (WPM) in a free browser-based session.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#practice-session" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-cyan-300 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200">
                Start free practice <span aria-hidden="true" className="ml-2">→</span>
              </a>
              <a href="#choose-drill" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                Explore the 4 drills
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-300">
              <span className="inline-flex items-center gap-2"><span className="text-emerald-300">✓</span> No download needed</span>
              <span className="inline-flex items-center gap-2"><span className="text-emerald-300">✓</span> Beginner friendly</span>
              <span className="inline-flex items-center gap-2"><span className="text-emerald-300">✓</span> WPM + accuracy feedback</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white/15 bg-white/[0.08] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">Your practice plan</p>
                  <p className="mt-1 text-lg font-extrabold text-white">Small steps. Better control.</p>
                </div>
                <span className="rounded-xl bg-emerald-400/15 px-3 py-2 text-xs font-bold text-emerald-200">4 drills</span>
              </div>
              <div className="space-y-3 py-5">
                {drills.map((drill, index) => (
                  <div key={drill.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/50 p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-black text-cyan-200">0{index + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-white">{drill.title}</p>
                      <p className="mt-0.5 truncate font-mono text-xs text-slate-400">{drill.keys}</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-400">{drill.time}</span>
                  </div>
                ))}
              </div>
              <p className="rounded-xl bg-cyan-300/10 px-4 py-3 text-sm leading-6 text-cyan-100">
                Tip: accuracy first. Let your speed grow as the keys become familiar.
              </p>
            </div>
            <div aria-hidden="true" className="absolute -bottom-5 -right-4 -z-10 h-28 w-28 rounded-full bg-indigo-400/30 blur-2xl" />
          </div>
        </div>
      </section>

      <section id="choose-drill" className="mx-auto w-[min(1180px,calc(100%-36px))] scroll-mt-8 py-14 sm:py-16">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-indigo-600">Choose your starting point</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">What would you like to practise?</h2>
          <p className="mt-3 text-base leading-7 text-slate-600">Pick the keyboard row or key group you want to work on. Your selection loads directly into the practice area below.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {drills.map((drill, index) => {
            const isSelected = selectedDrill === drill.id;
            return (
              <article key={drill.id} className={`relative flex flex-col rounded-2xl border p-5 transition duration-200 ${isSelected ? "border-indigo-500 bg-white shadow-xl shadow-indigo-950/10 ring-2 ring-indigo-500/15" : "border-slate-200 bg-white hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">{drill.eyebrow}</span>
                  <span className="text-xs font-bold text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="mt-3 text-xl font-extrabold text-slate-950">{drill.title}</h3>
                <p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-600">{drill.description}</p>
                <div className="mt-4 rounded-xl bg-slate-950 px-3 py-3">
                  <p className="font-mono text-xs leading-6 tracking-wider text-cyan-200">{drill.keys}</p>
                </div>
                <div className="mt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Sample text</p>
                  <code className="mt-1 block break-words text-xs leading-5 text-slate-700">{drill.practiceText}</code>
                </div>
                <button type="button" onClick={() => setSelectedDrill(drill.id)} aria-pressed={isSelected} className={`mt-5 min-h-11 w-full rounded-xl px-4 py-2.5 text-sm font-extrabold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${isSelected ? "bg-indigo-600 text-white hover:bg-indigo-700" : "border border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50"}`}>
                  {isSelected ? "✓ Selected" : "Choose this drill"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section id="practice-session" aria-labelledby="practice-session-heading" className="scroll-mt-6 bg-white py-14 sm:py-16">
        <div className="mx-auto w-[min(1180px,calc(100%-36px))]">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-indigo-600">Your practice space</p>
              <h2 id="practice-session-heading" className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Ready for your {currentDrillData.title.toLowerCase()} drill?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Choose a session length, focus on comfortable keystrokes, and review your WPM and accuracy when you finish.</p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">Free · Runs in your browser</span>
          </div>
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-extrabold text-slate-900">Session duration</p>
              <p className="mt-1 text-xs text-slate-500">Pick a time that feels manageable.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {durationOptions.map(({ seconds, label }) => {
                const isSelected = practiceDuration === seconds;
                return (
                  <button key={seconds} type="button" aria-pressed={isSelected} onClick={() => setSelectedDuration(seconds)} className={`rounded-lg border px-4 py-2 text-sm font-bold transition ${isSelected ? "border-indigo-600 bg-indigo-600 text-white shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"}`}>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
            <TypingApp
              key={`${currentDrillData.id}-${practiceDuration}`}
              defaultView="typing"
              returnView="tests"
              testsHeadingLevel="h2"
              resultsHeadingLevel="h2"
              activityLabel="Typing Practice"
              defaultDuration={practiceDuration}
              defaultMode={currentDrillData.mode}
              practiceSentences={[currentDrillData.practiceText]}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto w-[min(1180px,calc(100%-36px))] space-y-10 py-14 sm:py-16">
        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">01 · Practise</span>
            <h2 className="mt-3 text-xl font-extrabold text-slate-950">Focus on one key group</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Use the selected drill to repeat a manageable set of keys. Return your fingers to the home row when preparing for the next reach.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">02 · Build control</span>
            <h2 className="mt-3 text-xl font-extrabold text-slate-950">Keep a comfortable pace</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Slow down when mistakes appear. Aim for deliberate keystrokes and take a break if your hands feel strained.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">03 · Review</span>
            <h2 className="mt-3 text-xl font-extrabold text-slate-950">Check WPM and accuracy</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Review both measures together. Compare sessions using a similar drill and duration for a more useful picture of your progress.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-indigo-600">Touch typing basics</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Where should your fingers go on a keyboard?</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">Touch typing means typing without looking at the keys, with each finger responsible for a set of keys. Rest your fingers on the home row (A S D F for the left hand, J K L ; for the right) and use the small bumps on F and J to find your position. Your thumbs rest on the space bar.</p>
          </div>
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[560px] text-left text-sm text-slate-700">
              <caption className="sr-only">Which finger types which key in touch typing</caption>
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr><th scope="col" className="px-4 py-3">Finger</th><th scope="col" className="px-4 py-3">Left hand keys</th><th scope="col" className="px-4 py-3">Right hand keys</th></tr>
              </thead>
              <tbody>
                {fingerMap.map((item) => (
                  <tr key={item.finger} className="border-t border-slate-100">
                    <th scope="row" className="px-4 py-3 font-bold text-slate-900">{item.finger}</th>
                    <td className="px-4 py-3 font-mono text-xs sm:text-sm">{item.left}</td>
                    <td className="px-4 py-3 font-mono text-xs sm:text-sm">{item.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-600">Learn one row at a time: start with the home row, then move to the top row, bottom row, and numbers. Read our <Link href="/blog/touch-typing-for-beginners" className="font-bold text-indigo-700 underline underline-offset-2">touch typing guide for beginners</Link> and <Link href="/blog/qwerty-keyboard-guide" className="font-bold text-indigo-700 underline underline-offset-2">QWERTY keyboard guide</Link> for more detail.</p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">A simple daily typing practice routine</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">A short, repeatable session can be easier to maintain than an occasional long one. Many learners find 10–15 minutes manageable; adjust the time to your schedule and comfort.</p>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-7 text-slate-600 sm:text-base">
            <li>Warm up with the Home Row drill for one minute at a comfortable pace.</li>
            <li>Spend three to five minutes on the row or keys that cause you the most mistakes.</li>
            <li>Slow down when errors appear. Build accuracy before pushing for speed.</li>
            <li>Finish with a <Link href="/typing-test" className="font-bold text-indigo-700 underline underline-offset-2">timed typing test</Link> to check your WPM and accuracy.</li>
            <li>Compare your result with a session using the same drill and duration.</li>
          </ol>
          <p className="mt-5 text-sm leading-7 text-slate-600">Keep learning: <Link href="/blog/daily-typing-exercises-for-beginners" className="font-bold text-indigo-700 underline underline-offset-2">daily typing exercises</Link>, <Link href="/blog/type-faster-without-looking" className="font-bold text-indigo-700 underline underline-offset-2">typing without looking</Link>, <Link href="/blog/how-long-to-learn-touch-typing" className="font-bold text-indigo-700 underline underline-offset-2">how long touch typing takes</Link>, and <Link href="/blog/how-to-improve-typing-accuracy" className="font-bold text-indigo-700 underline underline-offset-2">improving typing accuracy</Link>.</p>
        </section>

        <section className="rounded-3xl border border-indigo-100 bg-indigo-50/70 p-6 sm:p-8">
          <h2 className="text-2xl font-black text-slate-950">Understand your WPM and accuracy</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700 sm:text-base">WPM (words per minute) estimates your typing pace, while accuracy shows how closely your keystrokes match the prompt. A faster result with more errors may not be more useful, so review both measures and compare similar practice sessions.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/typing-test" className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-indigo-700">Take a timed typing test →</Link>
            <Link href="/blog/average-typing-speed-by-age" className="rounded-xl border border-indigo-200 bg-white px-5 py-3 text-sm font-bold text-indigo-800 transition hover:bg-indigo-100">See typing speed benchmarks</Link>
          </div>
        </section>

        <section aria-labelledby="related-tools-heading" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 id="related-tools-heading" className="text-2xl font-black text-slate-950 sm:text-3xl">Keep building your typing skills</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">Move from focused drills to a timed test, structured lessons, or a quick game.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/typing-test" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50">Typing speed test</Link>
            <Link href="/typing-speed" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50">Typing speed guide</Link>
            <Link href="/lessons" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50">Free typing lessons</Link>
            <Link href="/typing-accuracy" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50">Typing accuracy</Link>
            <Link href="/games" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50">Typing games</Link>
            <Link href="/blog" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50">Typing guides</Link>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="mb-6 text-2xl font-black text-slate-950 sm:text-3xl">Typing practice FAQs</h2>
          <FaqAccordion items={practiceFaqs} keepAnswersInDom />
        </section>
      </div>
      <div className="border-t border-slate-200 bg-white py-5">
        <div className="mx-auto flex w-[min(1180px,calc(100%-36px))] flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm font-semibold text-slate-600">Ready to build a steadier typing habit?</p>
          <a href="#practice-session" className="inline-flex items-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-indigo-700">Start your free drill ↑</a>
        </div>
      </div>
    </main>
  );
}

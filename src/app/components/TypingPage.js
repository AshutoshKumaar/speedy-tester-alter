"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useTheme } from "../ThemeContext";

export default function TypingPage({ duration, mode, sentenceOverrides, onFinishTest, onBackToTests, activityLabel = "Typing Test" }) {
  const { 
    sentences, 
    selectedTheme, 
    themeData, 
    playTone,
    selectedSound,
    selectSound
  } = useTheme();

  const themeName = themeData[selectedTheme]?.name || "Princess Castle";
  const [isPadDark, setIsPadDark] = useState(false);

  // Active sentence configurations
  const sentenceList = sentenceOverrides?.length ? sentenceOverrides : (sentences[mode] || sentences.easy);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [currentSentence, setCurrentSentence] = useState(sentenceList[0]);
  const [completedLines, setCompletedLines] = useState([]);

  // Active status states
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasCurrentError, setHasCurrentError] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [hasStarted, setHasStarted] = useState(false);
  const [roundFinished, setRoundFinished] = useState(false);

  // Score statistics
  // Accuracy uses historical printable-key attempts; WPM uses net correct
  // characters currently advanced, so Backspace can undo text progress without
  // erasing the fact that a key was pressed.
  const [totalAttemptedKeystrokes, setTotalAttemptedKeystrokes] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalCorrectKeystrokes, setTotalCorrectKeystrokes] = useState(0);

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);
  const displayRef = useRef(null);
  const timeLeftRef = useRef(duration);

  // Sync refs to prevent stale closures inside timers/intervals
  const totalCorrectRef = useRef(totalCorrect);
  const totalAttemptedKeystrokesRef = useRef(totalAttemptedKeystrokes);
  const totalCorrectKeystrokesRef = useRef(totalCorrectKeystrokes);
  const completedLinesRef = useRef(completedLines);
  const currentSentenceRef = useRef(currentSentence);
  const hasCurrentErrorRef = useRef(hasCurrentError);
  const currentIndexRef = useRef(currentIndex);
  const hasStartedRef = useRef(hasStarted);
  const roundFinishedRef = useRef(roundFinished);

  useEffect(() => {
    totalCorrectRef.current = totalCorrect;
  }, [totalCorrect]);

  useEffect(() => {
    totalAttemptedKeystrokesRef.current = totalAttemptedKeystrokes;
  }, [totalAttemptedKeystrokes]);

  useEffect(() => {
    totalCorrectKeystrokesRef.current = totalCorrectKeystrokes;
  }, [totalCorrectKeystrokes]);

  useEffect(() => {
    completedLinesRef.current = completedLines;
  }, [completedLines]);

  useEffect(() => {
    currentSentenceRef.current = currentSentence;
  }, [currentSentence]);

  useEffect(() => {
    hasCurrentErrorRef.current = hasCurrentError;
  }, [hasCurrentError]);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    hasStartedRef.current = hasStarted;
  }, [hasStarted]);

  useEffect(() => {
    roundFinishedRef.current = roundFinished;
  }, [roundFinished]);

  const finishTest = useCallback(() => {
    setRoundFinished(true);
    roundFinishedRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);

    const elapsed = duration - timeLeftRef.current || duration;
    const minutes = Math.max(elapsed / 60, 1 / 60);
    
    const wpm = Math.round((totalCorrectRef.current / 5) / minutes);
    // Accuracy = correct printable keystrokes / all printable keystrokes.
    // Backspace is not an attempt; incorrect keys remain in the denominator,
    // while WPM uses correct characters still advanced in the text.
    const attempted = totalAttemptedKeystrokesRef.current;
    const accuracy = attempted === 0 ? 100 : Math.round((totalCorrectKeystrokesRef.current / attempted) * 100);
    const score = Math.max(0, Math.round(wpm * 12 + accuracy * 5 + completedLinesRef.current.length * 95 + totalCorrectRef.current));

    const finalResult = {
      duration: `${duration / 60} Minute ${activityLabel}`,
      mode: mode,
      wpm,
      accuracy,
      score,
      lines: completedLinesRef.current.length,
      theme: themeName,
      date: new Date().toLocaleDateString([], { month: "short", day: "numeric" })
    };

    onFinishTest(finalResult);
  }, [activityLabel, duration, mode, themeName, onFinishTest]);

  const startTimer = useCallback(() => {
    setHasStarted(true);
    hasStartedRef.current = true;
    timeLeftRef.current = duration;
    timerRef.current = setInterval(() => {
      timeLeftRef.current -= 1;
      const currentVal = timeLeftRef.current;
      setTimeLeft(currentVal);
      if (currentVal <= 0) {
        if (timerRef.current) clearInterval(timerRef.current);
        finishTest();
      }
    }, 1000);
  }, [duration, finishTest]);

  const resetTest = useCallback((newSentence = true) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = null;
    startTimeRef.current = null;
    setHasStarted(false);
    hasStartedRef.current = false;
    setRoundFinished(false);
    roundFinishedRef.current = false;
    setCompletedLines([]);
    completedLinesRef.current = [];
    setCurrentIndex(0);
    currentIndexRef.current = 0;
    setHasCurrentError(false);
    hasCurrentErrorRef.current = false;
    setTotalAttemptedKeystrokes(0);
    totalAttemptedKeystrokesRef.current = 0;
    setTotalCorrect(0);
    totalCorrectRef.current = 0;
    setTotalCorrectKeystrokes(0);
    totalCorrectKeystrokesRef.current = 0;
    setTimeLeft(duration);
    timeLeftRef.current = duration;

    if (newSentence) {
      const initialIndex = 0;
      setSentenceIndex(initialIndex);
      setCurrentSentence(sentenceList[initialIndex]);
      currentSentenceRef.current = sentenceList[initialIndex];
    }
  }, [duration, sentenceList]);

  // Initialize/Reset test when duration or mode changes
  useEffect(() => {
    resetTest(true);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [duration, mode, resetTest]);

  const selectNextSentence = useCallback((completed) => {
    const nextIdx = (sentenceIndex + 1) % sentenceList.length;
    setSentenceIndex(nextIdx);
    
    const newCompleted = [...completedLinesRef.current, currentSentenceRef.current];
    setCompletedLines(newCompleted);
    completedLinesRef.current = newCompleted;

    setCurrentSentence(sentenceList[nextIdx]);
    currentSentenceRef.current = sentenceList[nextIdx];
    setCurrentIndex(0);
    currentIndexRef.current = 0;
    setHasCurrentError(false);
    hasCurrentErrorRef.current = false;
  }, [sentenceIndex, sentenceList]);

  const handleKeyDown = useCallback((e) => {
    if (roundFinishedRef.current) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      if (hasCurrentErrorRef.current) {
        setHasCurrentError(false);
        hasCurrentErrorRef.current = false;
      } else if (currentIndexRef.current > 0) {
        const newIdx = currentIndexRef.current - 1;
        setCurrentIndex(newIdx);
        currentIndexRef.current = newIdx;
        
        const newCorrect = Math.max(0, totalCorrectRef.current - 1);
        setTotalCorrect(newCorrect);
        totalCorrectRef.current = newCorrect;
      }
      playTone("right");
      return;
    }

    if (e.key.length !== 1) return;

    e.preventDefault();
    
    if (!hasStartedRef.current) {
      startTimer();
    }

    const typedKey = e.key.toLowerCase();
    const expectedKey = currentSentenceRef.current[currentIndexRef.current]?.toLowerCase();

    // Forgiving correction path: typing the correct key automatically resolves the current error and moves forward
    if (typedKey === expectedKey) {
      playTone("right");
      
      const newCorrect = totalCorrectRef.current + 1;
      setTotalCorrect(newCorrect);
      totalCorrectRef.current = newCorrect;

      const newCorrectKeystrokes = totalCorrectKeystrokesRef.current + 1;
      setTotalCorrectKeystrokes(newCorrectKeystrokes);
      totalCorrectKeystrokesRef.current = newCorrectKeystrokes;

      const newAttempted = totalAttemptedKeystrokesRef.current + 1;
      setTotalAttemptedKeystrokes(newAttempted);
      totalAttemptedKeystrokesRef.current = newAttempted;

      setHasCurrentError(false);
      hasCurrentErrorRef.current = false;
      
      const nextIndex = currentIndexRef.current + 1;
      if (nextIndex >= currentSentenceRef.current.length) {
        selectNextSentence(currentSentenceRef.current);
      } else {
        setCurrentIndex(nextIndex);
        currentIndexRef.current = nextIndex;
      }
    } else {
      setHasCurrentError(true);
      hasCurrentErrorRef.current = true;

      const newAttempted = totalAttemptedKeystrokesRef.current + 1;
      setTotalAttemptedKeystrokes(newAttempted);
      totalAttemptedKeystrokesRef.current = newAttempted;

      playTone("wrong");
    }
  }, [playTone, selectNextSentence, startTimer]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (displayRef.current) {
      displayRef.current.scrollTop = displayRef.current.scrollHeight;
    }
  }, [completedLines, currentIndex]);

  // Derived metrics without impure Date.now() in render
  const elapsedSeconds = hasStarted ? Math.max(1, duration - timeLeft) : 0;
  const minutes = Math.max(elapsedSeconds / 60, 1 / 60);
  const currentWpm = hasStarted ? Math.round((totalCorrect / 5) / minutes) : 0;
  const currentAccuracy = totalAttemptedKeystrokes === 0
    ? 100
    : Math.round((totalCorrectKeystrokes / totalAttemptedKeystrokes) * 100);
  const currentScore = Math.max(0, Math.round(currentWpm * 12 + currentAccuracy * 5 + completedLines.length * 95 + totalCorrect));
  const currentProgress = hasStarted ? Math.min(((duration - timeLeft) / duration) * 100, 100) : 0;

  const handleSoundToggle = () => {
    selectSound(selectedSound === "off" ? "soft" : "off");
  };

  return (
    <section id="typingPage" className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-7 sm:pt-10 pb-8 animate-page-settle" aria-label={`Active ${activityLabel.toLowerCase()}`}>
      {/* Compact session header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            className="grid w-10 h-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shrink-0"
            type="button"
            onClick={onBackToTests}
            onKeyDown={(e) => e.stopPropagation()}
            aria-label="Back to tests"
          >
            <span className="w-2 h-2 border-l-2 border-b-2 border-current -rotate-45 translate-x-[1px]" />
          </button>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Typing session</p>
            <strong id="testTitle" className="block text-slate-900 font-black font-mooli text-lg sm:text-xl truncate">
              {duration / 60} Min {activityLabel}
            </strong>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 text-xs font-bold capitalize">{mode} mode</span>
          <button type="button" onClick={() => setIsPadDark((value) => !value)} aria-pressed={isPadDark} className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors">{isPadDark ? "☀ Light pad" : "☾ Dark pad"}</button>
          <button
            id="redoBtn"
            className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors"
            type="button"
            onClick={() => resetTest(true)}
            onKeyDown={(e) => e.stopPropagation()}
          >Redo</button>
          <button
            id="soundToggleBtn"
            className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors"
            type="button"
            onClick={handleSoundToggle}
            onKeyDown={(e) => e.stopPropagation()}
          >{selectedSound === "off" ? "Sound off" : "Sound on"}</button>
        </div>
      </div>

      {/* Live performance metrics at the top for quick glance */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl mx-auto mb-5">
        <div className="rounded-2xl border border-slate-200 bg-white px-2 py-3 sm:py-3.5 text-center shadow-sm">
          <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 mb-0.5">WPM</span>
          <strong className="block text-xl sm:text-2xl font-black font-mooli text-slate-900 tabular-nums">{currentWpm}</strong>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-2 py-3 sm:py-3.5 text-center shadow-sm">
          <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 mb-0.5">Accuracy</span>
          <strong className="block text-xl sm:text-2xl font-black font-mooli text-slate-900 tabular-nums">{currentAccuracy}%</strong>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-2 py-3 sm:py-3.5 text-center shadow-sm">
          <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 mb-0.5">Score</span>
          <strong className="block text-xl sm:text-2xl font-black font-mooli text-slate-900 tabular-nums">{currentScore}</strong>
        </div>
      </div>

      {/* Game board */}
      <div className="rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.08)] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-2xl bg-cover bg-center bg-indigo-50 border border-white shadow-sm shrink-0"
              style={{ backgroundImage: "var(--avatar-image)" }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-slate-400 font-extrabold">Active world</p>
              <strong id="themeWorldName" className="block text-slate-800 font-bold font-mooli text-base sm:text-lg truncate">{themeName}</strong>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 hidden sm:inline">Time left</span>
            <span id="timer" className="tabular-nums rounded-2xl bg-slate-900 text-white px-4 py-2 text-xl sm:text-2xl font-black font-mooli tracking-wider shadow-sm">
              {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="h-1.5 bg-slate-100">
          <div id="progressBar" className="h-full bg-theme-main transition-all duration-300" style={{ width: `${currentProgress}%` }} />
        </div>

        <div className={`relative min-h-[330px] sm:min-h-[390px] lg:min-h-[420px] px-5 sm:px-10 lg:px-14 py-9 sm:py-12 flex flex-col justify-center transition-colors duration-200 ${isPadDark ? "bg-slate-950" : "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/70 via-white to-white"}`}>
          <div className="max-w-4xl w-full mx-auto">
            <div className="flex items-center justify-between gap-3 mb-6">
              <span className={`text-[11px] font-extrabold uppercase tracking-[0.18em] ${isPadDark ? "text-slate-500" : "text-slate-400"}`}>Your passage</span>
              <span className={`text-xs font-medium ${isPadDark ? "text-slate-500" : "text-slate-400"}`}>Type the highlighted character next</span>
            </div>
            <section className="quote-display select-none">
              <div
                id="quoteDisplay"
                className={`quote-display overflow-y-auto max-h-[270px] sm:max-h-[300px] font-mooli text-[23px] sm:text-[28px] lg:text-[32px] leading-[1.85] tracking-[0.015em] font-medium pr-2 select-none ${isPadDark ? "text-slate-300" : "text-slate-500"}`}
                ref={displayRef}
                aria-label="Text to type"
              >
                {completedLines.map((line, lineIdx) => (
                  <div key={lineIdx} className="mb-2">
                    {line.split("").map((char, charIdx) => (
                      <span key={charIdx} className={isPadDark ? "text-emerald-400 font-semibold" : "text-emerald-600 font-semibold"}>{char}</span>
                    ))}
                  </div>
                ))}
                <div className="leading-relaxed">
                  {currentSentence.split("").map((char, charIdx) => {
                    let charStyle = isPadDark ? "text-slate-500 font-medium" : "text-slate-400 font-medium";
                    if (charIdx < currentIndex) {
                      charStyle = isPadDark ? "text-emerald-400 font-semibold" : "text-emerald-600 font-semibold";
                    } else if (charIdx === currentIndex) {
                      charStyle = hasCurrentError
                        ? "text-rose-200 font-bold bg-rose-950 rounded-md ring-2 ring-rose-500"
                        : isPadDark ? "text-white font-bold bg-indigo-700 rounded-md ring-2 ring-indigo-400" : "text-indigo-950 font-bold bg-indigo-100 rounded-md ring-2 ring-indigo-200";
                    }
                    return <span key={charIdx} className={charStyle}>{char}</span>;
                  })}
                </div>
              </div>
            </section>
          </div>

          {!hasStarted && (
            <div id="pauseToast" className={`absolute inset-0 z-10 flex items-center justify-center backdrop-blur-[3px] px-5 py-8 ${isPadDark ? "bg-slate-950/75" : "bg-white/75"}`}>
              <div className={`w-full max-w-sm rounded-3xl border px-6 sm:px-8 py-7 text-center shadow-[0_18px_60px_rgba(30,41,59,0.16)] ${isPadDark ? "border-slate-700 bg-slate-900" : "border-white bg-white/95"}`}>
                <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <h2 className={`text-xl font-black font-mooli mb-2 ${isPadDark ? "text-white" : "text-slate-900"}`}>Ready when you are</h2>
                <p className={`text-sm leading-6 mb-5 ${isPadDark ? "text-slate-300" : "text-slate-500"}`}>Press any key or select Start practice to begin. Focus on the text and find your rhythm.</p>
                <button
                  type="button"
                  className="w-full rounded-xl bg-slate-900 hover:bg-indigo-700 text-white font-bold text-sm px-6 py-3.5 shadow-md shadow-slate-900/10 transition-colors active:scale-[0.98]"
                  onClick={() => { startTimer(); window.focus(); }}
                  onKeyDown={(e) => e.stopPropagation()}
                >Start practice</button>
                <p className={`mt-3 text-[11px] font-medium ${isPadDark ? "text-slate-500" : "text-slate-400"}`}>Or simply press any key to begin</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live performance metrics at the top for quick glance */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl mx-auto mb-5">
        <div className="rounded-2xl border border-slate-200 bg-white px-2 py-3 sm:py-3.5 text-center shadow-sm">
          <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 mb-0.5">WPM</span>
          <strong className="block text-xl sm:text-2xl font-black font-mooli text-slate-900 tabular-nums">{currentWpm}</strong>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-2 py-3 sm:py-3.5 text-center shadow-sm">
          <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 mb-0.5">Accuracy</span>
          <strong className="block text-xl sm:text-2xl font-black font-mooli text-slate-900 tabular-nums">{currentAccuracy}%</strong>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-2 py-3 sm:py-3.5 text-center shadow-sm">
          <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 mb-0.5">Score</span>
          <strong className="block text-xl sm:text-2xl font-black font-mooli text-slate-900 tabular-nums">{currentScore}</strong>
        </div>
      </div>
    </section>
  );
}

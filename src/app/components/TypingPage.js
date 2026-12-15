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
    <section id="typingPage" className="w-full max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-8 py-8 sm:py-10 animate-page-settle" aria-label={`Active ${activityLabel.toLowerCase()}`}>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/95 backdrop-blur border border-slate-200/80 px-5 sm:px-7 py-5 rounded-3xl shadow-lg mb-6">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button 
            className="grid w-[38px] h-[34px] place-items-center border border-slate-250 rounded-xl bg-slate-50 hover:bg-slate-100 active:scale-95 transition-all shrink-0" 
            type="button" 
            onClick={onBackToTests} 
            onKeyDown={(e) => e.stopPropagation()}
            aria-label="Back to tests"
          >
            <span className="w-2 h-2 border-l-2 border-b-2 border-slate-650 -rotate-45 translate-x-[1px]"></span>
          </button>
          <strong id="testTitle" className="text-slate-900 font-black font-mooli text-xl sm:text-2xl truncate">
            {`${duration / 60} Min ${activityLabel}`}
          </strong>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <span className="bg-slate-100 text-slate-600 font-mooli text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 shrink-0 capitalize">
            {mode} Mode
          </span>
          <span id="timer" className="text-xl sm:text-2xl font-black font-mooli text-theme-dark bg-theme-soft/60 px-5 py-2 rounded-xl border border-theme-main/15 shadow-inner shrink-0">
            {`${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, "0")}`}
          </span>
          <button 
            id="redoBtn" 
            className="px-4 py-1.5 rounded-xl font-bold font-mooli text-xs text-slate-700 bg-white hover:bg-slate-50 border border-slate-250 active:scale-95 transition-all shrink-0"
            type="button" 
            onClick={() => resetTest(true)}
            onKeyDown={(e) => e.stopPropagation()}
          >
            Redo
          </button>
          <button 
            id="soundToggleBtn" 
            className="px-4 py-1.5 rounded-xl font-bold font-mooli text-xs text-white bg-theme-main hover:bg-theme-main/90 border border-transparent shadow-sm active:scale-95 transition-all shrink-0"
            type="button" 
            onClick={handleSoundToggle}
            onKeyDown={(e) => e.stopPropagation()}
          >
            {selectedSound === "off" ? "Sounds Off" : "Sounds On"}
          </button>
        </div>
      </div>

      <div className="w-full h-3 bg-slate-200/70 rounded-full overflow-hidden mb-8 border border-slate-350/15">
        <div 
          id="progressBar" 
          className="h-full bg-theme-main transition-all duration-300 shadow-sm"
          style={{ width: `${currentProgress}%` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 mb-8 items-stretch">
        {/* World info card */}
        <div className="lg:col-span-3 bg-gradient-to-br from-white to-slate-50 border border-slate-200/80 p-5 sm:p-7 rounded-3xl shadow-lg flex lg:flex-col items-center gap-4 lg:gap-6 text-left lg:text-center justify-center min-h-[150px] lg:min-h-[360px]">
          <div 
            className="w-20 h-20 sm:w-24 sm:h-24 lg:w-36 lg:h-36 rounded-3xl bg-cover bg-center bg-slate-100 border border-slate-200/80 shadow-inner shrink-0"
            style={{ backgroundImage: 'var(--avatar-image)' }}
          />
          <div className="flex-1 lg:flex-none flex flex-col justify-center min-w-0">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-extrabold font-mooli leading-none mb-2">
              Active World
            </p>
            <strong id="themeWorldName" className="text-slate-900 font-black font-mooli text-xl sm:text-2xl lg:text-3xl truncate">
              {themeName}
            </strong>
          </div>
        </div>

        {/* Core typing block */}
        <div className="lg:col-span-9 bg-gradient-to-br from-white via-white to-indigo-50/50 backdrop-blur-md border-2 border-indigo-100 rounded-3xl shadow-xl shadow-indigo-950/5 p-5 sm:p-8 lg:p-10 min-h-[360px] sm:min-h-[420px] lg:min-h-[480px] flex flex-col relative overflow-hidden justify-center">
          <section className="quote-display select-none">
            <div 
              id="quoteDisplay" 
              className="quote-display overflow-y-auto max-h-[300px] sm:max-h-[340px] lg:max-h-[360px] font-mooli text-2xl sm:text-3xl lg:text-4xl leading-[1.9] tracking-wide text-slate-700 font-semibold pr-2 select-none" 
              ref={displayRef}
              aria-label="Text to type"
            >
              {/* Render completed lines */}
              {completedLines.map((line, lineIdx) => (
                <div key={lineIdx} className="mb-2">
                  {line.split("").map((char, charIdx) => (
                    <span key={charIdx} className="text-emerald-500 font-black tracking-wide border-b border-transparent">
                      {char}
                    </span>
                  ))}
                </div>
              ))}

              {/* Render active line */}
              <div className="leading-relaxed">
                {currentSentence.split("").map((char, charIdx) => {
                  let charStyle = "text-slate-400 font-bold border-b border-transparent";
                  if (charIdx < currentIndex) {
                    charStyle = "text-emerald-500 font-black border-b border-transparent";
                  } else if (charIdx === currentIndex) {
                    charStyle = hasCurrentError 
                      ? "text-rose-600 font-black bg-rose-100 px-0.5 rounded border-b-2 border-rose-500 animate-pulse" 
                      : "text-theme-dark font-black bg-theme-soft/50 px-0.5 rounded border-b-2 border-theme-main animate-pulse";
                  }
                  return (
                    <span key={charIdx} className={charStyle}>
                      {char}
                    </span>
                  );
                })}
              </div>
            </div>
          </section>

          {!hasStarted && (
            <div id="pauseToast" className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-indigo-950/90 to-slate-900/95 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center text-center p-6 sm:p-10 z-10 transition-all">
              <div className="max-w-md text-white">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-16 h-16 sm:w-20 sm:h-20 text-[var(--theme-accent)] mb-5 animate-bounce mx-auto">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-bold font-mooli text-base sm:text-lg leading-relaxed mb-6">
                  The timer starts when you press any key. Type the text as fast as you can.
                </p>
                <button 
                  type="button"
                  className="px-8 py-4 bg-gradient-to-r from-cyan-300 to-indigo-200 hover:from-cyan-200 hover:to-indigo-100 text-slate-950 font-black font-mooli text-sm sm:text-base rounded-2xl shadow-xl shadow-black/20 active:scale-95 transition-all"
                  onClick={() => {
                    startTimer();
                    window.focus();
                  }}
                  onKeyDown={(e) => e.stopPropagation()}
                >
                  Ready to Start!
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Real-time stats display under board */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-5xl mx-auto">
        <div className="bg-white/90 backdrop-blur-md border border-slate-200/80 py-5 sm:py-7 px-3 sm:px-6 rounded-2xl sm:rounded-3xl shadow-md text-center flex flex-col justify-center items-center group hover:shadow">
          <span className="text-xs sm:text-sm font-extrabold font-mooli uppercase tracking-[0.16em] text-slate-500 mb-1">WPM</span>
          <strong className="text-3xl sm:text-4xl lg:text-5xl font-black font-mooli text-slate-900">{currentWpm}</strong>
        </div>
        <div className="bg-white/90 backdrop-blur-md border border-slate-200/80 py-4 px-5 rounded-2xl shadow-sm text-center flex flex-col justify-center items-center group hover:shadow">
          <span className="text-xxs font-extrabold font-mooli uppercase tracking-wider text-slate-500 mb-0.5">Accuracy</span>
          <strong className="text-xl sm:text-2xl font-black font-mooli text-slate-800">{currentAccuracy}%</strong>
        </div>
        <div className="bg-white/90 backdrop-blur-md border border-slate-200/80 py-4 px-5 rounded-2xl shadow-sm text-center flex flex-col justify-center items-center group hover:shadow">
          <span className="text-xxs font-extrabold font-mooli uppercase tracking-wider text-slate-500 mb-0.5">Score</span>
          <strong className="text-xl sm:text-2xl font-black font-mooli text-slate-800">{currentScore}</strong>
        </div>
      </div>
    </section>
  );
}

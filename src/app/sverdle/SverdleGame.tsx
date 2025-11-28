'use client';

import { useActionState, useEffect, useState, useTransition } from 'react';
import { enter, update as updateAction, restart as restartAction } from './actions';
import confetti from 'canvas-confetti';
import clsx from 'clsx';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';

type Props = {
  guesses: string[];
  answers: string[];
  answer: string | null;
};

const ROWS = Array.from(Array(6).keys());
const COLS = Array.from(Array(5).keys());

export default function SverdleGame({ guesses, answers, answer }: Props) {
  const won = answers.at(-1) === 'xxxxx';
  const i = won ? -1 : answers.length;
  
  // Optimistic current guess state
  const [currentGuess, setCurrentGuess] = useState(guesses[i] || '');
  
  // Sync currentGuess with props when the round changes (e.g. after valid enter)
  // or when initial load happens.
  useEffect(() => {
     if (i >= 0) {
       setCurrentGuess(guesses[i] || '');
     }
  }, [guesses, i]);

  // Form state for enter action
  const [enterState, enterAction, isPending] = useActionState(enter, { badGuess: false });

  // Confetti
  const shouldReduceMotion = useReducedMotion();
  useEffect(() => {
    if (won) {
        confetti({
            particleCount: shouldReduceMotion ? 0 : undefined,
            force: 0.7,
            spread: 360,
            startVelocity: 30,
            colors: ['#ff3e00', '#40b3ff', '#676778'],
            origin: { x: 0.5, y: 0.3 }
        });
    }
  }, [won, shouldReduceMotion]);


  const submittable = currentGuess.length === 5;

  // Derived classnames for keyboard
  const { classnames, description } = (() => {
    let classnames: Record<string, 'exact' | 'close' | 'missing'> = {};
    let description: Record<string, string> = {};

    answers.forEach((ans, idx) => {
        const guess = guesses[idx];
        for (let j = 0; j < 5; j++) {
            const letter = guess[j];
            if (ans[j] === 'x') {
                classnames[letter] = 'exact';
                description[letter] = 'correct';
            } else if (!classnames[letter]) {
                classnames[letter] = ans[j] === 'c' ? 'close' : 'missing';
                description[letter] = ans[j] === 'c' ? 'present' : 'absent';
            }
        }
    });
    return { classnames, description };
  })();

  // Handlers
  const handleKey = (key: string) => {
    if (key === 'backspace') {
        setCurrentGuess(prev => prev.slice(0, -1));
    } else if (currentGuess.length < 5 && /^[a-z]$/.test(key)) {
        setCurrentGuess(prev => prev + key);
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    
    if (event.key === 'Enter' && !submittable) return;

    if (event.key === 'Backspace') {
        handleKey('backspace');
    } else if (/^[a-z]$/i.test(event.key)) {
        handleKey(event.key.toLowerCase());
    }
  };

  useEffect(() => {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, submittable]);


  return (
    <div className="flex flex-col items-center justify-center gap-[1rem] flex-1 w-full h-full relative">
        <h1 className="visually-hidden">Sverdle</h1>

        <form action={enterAction} className="flex flex-col items-center justify-center gap-[1rem] w-full flex-1">
             <Link className="how-to-play text-[var(--color-text)] flex items-center before:content-['i'] before:inline-block before:text-[0.8em] before:font-[900] before:w-[1em] before:h-[1em] before:p-[0.2em] before:leading-[1] before:border-[1.5px] before:border-solid before:border-[var(--color-text)] before:rounded-[50%] before:text-center before:mr-[0.5em] before:relative before:top-[-0.05em]" href="/sverdle/how-to-play">
                How to play
             </Link>

             <div 
                className={clsx(
                    "grid w-full h-full flex flex-col justify-start max-w-[min(100vw,40vh,380px)] self-center justify-self-center",
                    !won && "playing",
                    enterState?.badGuess && "bad-guess"
                )}
                style={{ "--width": "min(100vw, 40vh, 380px)" } as React.CSSProperties}
            >
                {ROWS.map(row => {
                    const current = row === i;
                    const guess = current ? currentGuess : guesses[row];
                    const ans = answers[row];
                    
                    return (
                        <div key={row} className={clsx(
                            "row grid grid-cols-5 gap-[0.2rem] mb-[0.2rem]",
                            current && "current",
                            current && enterState?.badGuess && "animate-wiggle" // Apply wiggle if bad guess
                        )}>
                            <h2 className="visually-hidden">Row {row + 1}</h2>
                            {COLS.map(col => {
                                const value = guess?.[col] ?? '';
                                const letterAnswer = ans?.[col]; // 'x', 'c', '_'
                                const exact = letterAnswer === 'x';
                                const close = letterAnswer === 'c';
                                const missing = letterAnswer === '_';
                                const selected = current && col === guess.length;

                                return (
                                    <div key={col} className={clsx(
                                        "letter flex items-center justify-center text-center box-border lowercase border-none text-[calc(0.08*var(--width))] rounded-[2px] bg-white m-0 text-[rgba(0,0,0,0.7)] aspect-square w-full",
                                        exact && "bg-[var(--color-theme-2)] text-white",
                                        close && "border-[2px] border-solid border-[var(--color-theme-2)]",
                                        missing && "bg-[rgba(255,255,255,0.5)] text-[rgba(0,0,0,0.5)]",
                                        selected && "outline-[2px] outline-solid outline-[var(--color-theme-1)]"
                                    )}>
                                        {value}
                                        <span className="visually-hidden">
                                            {exact ? '(correct)' : close ? '(present)' : missing ? '(absent)' : 'empty'}
                                        </span>
                                        <input name="guess" disabled={!current} type="hidden" value={value} />
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
             </div>

             <div className="controls text-center justify-center h-[min(18vh,10rem)]">
                {won || answers.length >= 6 ? (
                    <>
                        {!won && answer && <p>the answer was "{answer}"</p>}
                        <button 
                            data-key="enter" 
                            className="restart w-full p-[1rem] bg-[rgba(255,255,255,0.5)] rounded-[2px] border-none focus:bg-[var(--color-theme-1)] focus:text-white focus:outline-none hover:bg-[var(--color-theme-1)] hover:text-white" 
                            formAction={restartAction}
                        >
                            {won ? 'you won :)' : `game over :(`} play again?
                        </button>
                    </>
                ) : (
                    <div className="keyboard relative flex flex-col gap-[0.2rem] h-full">
                        <button 
                            data-key="enter" 
                            className={clsx(
                                "absolute bottom-0 right-[calc(50%+3.5*min(8vw,4vh,40px)+0.8rem)] w-[calc(1.5*min(8vw,4vh,40px))] h-[calc(1/3*(100%-2*0.2rem))] uppercase text-[calc(0.3*min(8vw,4vh,40px))] pt-[calc(0.15*min(8vw,4vh,40px))] bg-white text-black border-none rounded-[2px] m-0 disabled:opacity-50 focus:bg-[var(--color-theme-1)] focus:text-white focus:outline-none",
                                submittable && "outline-[2px] outline-solid outline-[var(--color-theme-1)]"
                            )}
                            disabled={!submittable}
                            // Default type is submit, so it triggers enterAction
                        >
                            enter
                        </button>

                        <button
                            onClick={(e) => { e.preventDefault(); handleKey('backspace'); }}
                            data-key="backspace"
                            formAction={updateAction}
                            name="key"
                            value="backspace"
                            className="absolute bottom-0 left-[calc(50%+3.5*min(8vw,4vh,40px)+0.8rem)] w-[calc(1.5*min(8vw,4vh,40px))] h-[calc(1/3*(100%-2*0.2rem))] uppercase text-[calc(0.3*min(8vw,4vh,40px))] pt-[calc(0.15*min(8vw,4vh,40px))] bg-white text-black border-none rounded-[2px] m-0 focus:bg-[var(--color-theme-1)] focus:text-white focus:outline-none"
                        >
                            back
                        </button>

                        {['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((rowStr) => (
                            <div key={rowStr} className="row flex justify-center gap-[0.2rem] flex-1">
                                {rowStr.split('').map((letter) => (
                                    <button
                                        key={letter}
                                        onClick={(e) => { e.preventDefault(); handleKey(letter); }}
                                        data-key={letter}
                                        className={clsx(
                                            "w-[min(8vw,4vh,40px)] bg-white text-black border-none rounded-[2px] text-[calc(min(8vw,4vh,40px)*0.5)] m-0 focus:bg-[var(--color-theme-1)] focus:text-white focus:outline-none",
                                            classnames[letter] === 'exact' && "bg-[var(--color-theme-2)] text-white",
                                            classnames[letter] === 'missing' && "opacity-50",
                                            classnames[letter] === 'close' && "border-[2px] border-solid border-[var(--color-theme-2)]"
                                        )}
                                        disabled={submittable} // Svelte logic: disabled={submittable}
                                        formAction={updateAction}
                                        name="key"
                                        value={letter}
                                        aria-label={`${letter} ${description[letter] || ''}`}
                                    >
                                        {letter}
                                    </button>
                                ))}
                            </div>
                        ))}
                    </div>
                )}
             </div>
        </form>
    </div>
  );
}


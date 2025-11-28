import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to play Sverdle",
  description: "How to play Sverdle",
};

export default function HowToPlay() {
  return (
    <div className="text-column flex flex-col max-w-[48rem] flex-[0.6] justify-center mx-auto">
      <h1>How to play Sverdle</h1>

      <p>
        Sverdle is a clone of{" "}
        <a href="https://www.nytimes.com/games/wordle/index.html">Wordle</a>,
        the game that took the world by storm in early 2022.
      </p>

      <p>
        You have six tries to guess the five-letter word. After each guess, the
        tiles will change color to show how close your guess was to the word.
      </p>

      <div className="example my-[1rem]">
        <div className="row flex gap-[0.2rem]">
          <span className="letter exact bg-[var(--color-theme-2)] text-white w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] rounded-[2px]">
            S
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            W
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            I
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            F
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            T
          </span>
        </div>
        <p>
          The letter <strong>S</strong> is in the word and in the correct spot.
        </p>
      </div>

      <div className="example my-[1rem]">
        <div className="row flex gap-[0.2rem]">
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            R
          </span>
          <span className="letter close border-[2px] border-solid border-[var(--color-theme-2)] w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] rounded-[2px]">
            E
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            L
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            A
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            X
          </span>
        </div>
        <p>
          The letter <strong>E</strong> is in the word but in the wrong spot.
        </p>
      </div>

      <div className="example my-[1rem]">
        <div className="row flex gap-[0.2rem]">
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            C
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            L
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            O
          </span>
          <span className="letter missing bg-[rgba(255,255,255,0.5)] text-[rgba(0,0,0,0.5)] w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] rounded-[2px]">
            N
          </span>
          <span className="letter w-[2rem] h-[2rem] flex items-center justify-center text-[1.2rem] border-[1px] border-[#ccc] rounded-[2px]">
            E
          </span>
        </div>
        <p>
          The letter <strong>N</strong> is not in the word in any spot.
        </p>
      </div>
    </div>
  );
}

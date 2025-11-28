import { cookies } from 'next/headers';
import { Game } from '../lib/game/game';
import SverdleGame from './SverdleGame';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sverdle',
  description: 'A Wordle clone written in SvelteKit (ported to Next.js)',
};

export default async function Page() {
  const cookieStore = await cookies();
  const game = new Game(cookieStore.get('sverdle')?.value);

  return (
    <SverdleGame
      guesses={game.guesses}
      answers={game.answers}
      answer={game.answers.length >= 6 ? game.answer : null}
    />
  );
}


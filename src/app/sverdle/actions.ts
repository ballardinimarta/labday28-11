'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { Game } from '../lib/game/game';

export async function update(formData: FormData) {
  const cookieStore = await cookies();
  const game = new Game(cookieStore.get('sverdle')?.value);

  const key = formData.get('key') as string;
  const i = game.answers.length;

  if (key === 'backspace') {
    game.guesses[i] = game.guesses[i].slice(0, -1);
  } else {
    game.guesses[i] += key;
  }

  cookieStore.set('sverdle', game.toString());
  revalidatePath('/sverdle');
}

export async function enter(prevState: any, formData: FormData) {
  const cookieStore = await cookies();
  const game = new Game(cookieStore.get('sverdle')?.value);

  const guess = formData.getAll('guess') as string[];

  if (!game.enter(guess)) {
    return { badGuess: true };
  }

  cookieStore.set('sverdle', game.toString());
  revalidatePath('/sverdle');
  return { badGuess: false };
}

export async function restart() {
  const cookieStore = await cookies();
  cookieStore.delete('sverdle');
  revalidatePath('/sverdle');
}


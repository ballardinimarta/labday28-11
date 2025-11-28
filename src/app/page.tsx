import Image from "next/image";
import Counter from "@/components/Counter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Svelte demo app",
};

export default function Home() {
  return (
    <section className="flex flex-col justify-center items-center flex-[0.6]">
      <h1 className="w-full text-[2rem] text-center font-normal sm:text-[2.4rem]">
        <span className="welcome block relative w-full">
          <picture>
            <source srcSet="/images/svelte-welcome.webp" type="image/webp" />
            <img
              src="/images/svelte-welcome.png"
              alt="Welcome"
              className="w-full h-auto block"
              width={2048}
              height={495}
            />
          </picture>
        </span>
        to your new
        <br />
        SvelteKit app
      </h1>

      <h2 className="text-[1rem] font-normal my-4">
        try editing <strong>src/app/page.tsx</strong>
      </h2>

      <Counter />
    </section>
  );
}

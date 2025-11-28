import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About this app",
};

export default function About() {
  return (
    <div className="text-column flex flex-col max-w-[48rem] flex-[0.6] justify-center mx-auto">
      <h1>About this app</h1>

      <p>
        This is a <a href="https://svelte.dev/docs/kit">SvelteKit</a> app. You
        can make your own by typing the following into your command line and
        following the prompts:
      </p>

      <pre>npx sv create</pre>

      <p>
        The page you&#39;re looking at is purely static HTML, with no
        client-side interactivity needed. Because of that, we don&#39;t need to
        load any JavaScript. Try viewing the page&#39;s source, or opening the
        devtools network panel and reloading.
      </p>

      <p>
        The <Link href="/sverdle">Sverdle</Link> page illustrates
        SvelteKit&#39;s data loading and form handling. Try using it with
        JavaScript disabled!
      </p>
    </div>
  );
}

import { JSX } from "react";

export default function HomePage(): JSX.Element {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen p-10 text-center">
      <h2 className="text-4xl font-bold mb-4">Greenfield School</h2>
      <p className="max-w-2xl mb-6">
        Greenfield School is dedicated to providing quality education and a nurturing
        environment where students can grow academically and personally.
      </p>
      <img
        src="https://picsum.photos/800/400?random=30"
        alt="School Campus"
        className="rounded-xl shadow-lg"
      />
    </section>
  );
}

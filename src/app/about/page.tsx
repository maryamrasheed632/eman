import { JSX } from "react";

export default function AboutPage(): JSX.Element {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen p-10 text-center bg-gray-100">
      <h2 className="text-3xl font-semibold mb-4">About Greenfield School</h2>
      <p className="max-w-2xl mb-6">
        Established in 2005, Greenfield School has grown into a leading institution
        offering a balanced curriculum, modern facilities, and dedicated teachers.
        Our mission is to prepare students for a bright future with strong values
        and knowledge.
      </p>
      <img
        src="https://picsum.photos/700/350?random=31"
        alt="download.jpeg"
        className="rounded-xl shadow-lg"
      />
    </section>
  );
}

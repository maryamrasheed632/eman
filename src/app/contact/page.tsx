import { JSX } from "react";

export default function ContactPage(): JSX.Element {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen p-10 text-center">
      <h2 className="text-3xl font-semibold mb-4">Contact Us</h2>
      <p className="mb-6">
        Reach out to us for admissions, inquiries, or school visits.
      </p>
      <img
        src="https://picsum.photos/600/300?random=32"
        alt="download.jpeg"
        className="rounded-xl shadow-lg mb-6"
      />
      <div>
        <p>📍 Address: Greenfield School, Education Road, City Center</p>
        <p>📞 Phone: +92 300 1122334</p>
        <p>📧 Email: info@greenfieldschool.com</p>
      </div>
    </section>
  );
}

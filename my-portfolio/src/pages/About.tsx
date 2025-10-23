import { useState } from "react";

const About = () => {
  const email = "name@example.com";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // reset after 2 seconds
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <section id="about" className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold">About me</h2>
            <p className="mt-4 text-slate-600">
              I’m a full-stack web developer with a focus on front-end
              interfaces. My day-to-day work involves building responsive UI,
              optimizing performance, and collaborating with designers and
              backend engineers to ship features users love.
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-xs text-slate-400">Experience</div>
                <div className="mt-1 font-semibold">3+ years</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-xs text-slate-400">Location</div>
                <div className="mt-1 font-semibold">Dhaka, Bangladesh</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-xs text-slate-400">Availability</div>
                <div className="mt-1 font-semibold">Open to work</div>
              </div>
              {/* Email automatically copies on click */}
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-xs text-slate-400">Email</div>
                <div
                  className="mt-1 font-semibold truncate cursor-pointer hover:text-indigo-600 "
                  title="Click to copy"
                  onClick={handleCopy}
                >
                  {copied ? "Copied!" : email}
                </div>
              </div>
            </div>
          </div>

          <aside className="bg-white rounded-2xl p-4 shadow-sm">
            <h4 className="text-sm font-medium">Contact</h4>
            <p className="mt-2 text-sm text-slate-600 ">
              Email me at{" "}
              <span
                className="underline cursor-pointer hover:text-indigo-600"
                onClick={handleCopy}
                title="Click to copy"
              >
                {email}
              </span>
              <br />
              or <br /> connect via{" "}
              <a href="#" className="underline">
                LinkedIn
              </a>
              .
            </p>

            <div className="mt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white"
              >
                Say hello
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default About;

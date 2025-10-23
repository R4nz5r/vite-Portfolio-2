const Contact = () => {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <section id="contact" className="py-12">
        <h2 className="text-2xl font-semibold">Get in touch</h2>
        <p className="mt-2 text-slate-600">
          Want to work together or just say hi? Send a short message and I’ll
          reply.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <form className="bg-white p-6 rounded-2xl shadow-sm">
            <label className="block">
              <span className="text-sm text-slate-600">Name</span>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-slate-200 shadow-sm p-2"
                placeholder="Your name"
              />
            </label>
            <label className="block mt-4">
              <span className="text-sm text-slate-600">Email</span>
              <input
                type="email"
                className="mt-1 block w-full rounded-md border-slate-200 shadow-sm p-2"
                placeholder="you@example.com"
              />
            </label>
            <label className="block mt-4">
              <span className="text-sm text-slate-600">Message</span>
              <textarea
                className="mt-1 block w-full rounded-md border-slate-200 shadow-sm p-2 h-32"
                placeholder="Say hello..."
              ></textarea>
            </label>
            <div className="mt-4">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
              >
                Send message
              </button>
            </div>
          </form>

          <div className="flex flex-col justify-center p-6">
            <div className="text-sm text-slate-600">Prefer quick contact?</div>
            <a
              href="mailto:name@example.com"
              className="mt-4 inline-flex items-center gap-2 px-4 py-3 rounded-lg border"
            >
              Email me
            </a>

            <div className="mt-6 text-slate-500 text-sm">
              You can also find more of my work on GitHub and LinkedIn.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;

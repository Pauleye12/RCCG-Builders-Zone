const ContactUs: React.FC = () => {
  return (
    <section className="bg-linear-to-r from-[#111e70] via-[#064b8b] to-[#0076a5] px-6 py-35 text-white md:px-10 w-full">
      <div className="mx-auto max-w-[2000px]">
        <div className="lg:ml-6 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 md:ml-6 md:gap-x-90 md:gap-y-30 lg:gap-60">
          <div>
            <img
              src="/logo.png"
              alt="The Elevation Church"
              className="h-20 w-auto"
            />

            <p className="mt-8 text-sm md:text-[16px]">
              ...Making Greatness Common
            </p>

            <div className="mt-8 space-y-5 text-sm">
              <a
                href="mailto:info@elevationng.org"
                className="flex items-center gap-4 hover:text-white/75 text-sm md:text-[16px]"
              >
                <span aria-hidden="true">✉</span>
                Contact Us
              </a>

              <a
                href=""
                className="flex items-start gap-4 hover:text-white/75 text-sm md:text-[16px]"
              >
                <span aria-hidden="true">⌖</span>
                <span>
                  1 Resurrection Drive, Lekki-
                  <br />
                  Epe Expressway, Lagos
                </span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Quick Links</h2>
            <ul className="mt-8 space-y-5 text-sm md:text-[16px] text-white/80">
              <li>
                <a href="#" className="hover:text-white">
                  Who We Are
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Our Expressions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Give
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Testimonies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Articles
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Service Times</h2>
            <ul className="mt-8 space-y-5 text-sm md:text-[16px] text-white/80">
              <li>Sundays: 7AM, 9AM &amp; 11:30AM</li>
              <li>Wednesdays: 6:30PM</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Media</h2>
            <ul className="mt-8 space-y-5 text-sm md:text-[16px] text-white/80">
              <li>
                <a href="#" className="hover:text-white">
                  Watch Live
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Sermons
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/30 pt-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-white/80">
              <p>
                © 2026 The Redeem Christian Church Of God. All rights reserved.
              </p>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white">
                Terms and Conditions
              </a>
            </div>

            <div className="flex gap-4">
              <a
                href="#"
                aria-label="X"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 text-lime-400 hover:bg-white/10"
              >
                <img
                  src="/instagram1.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6"
                />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 text-lime-400 hover:bg-white/10"
              >
                <img
                  src="/facebook.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7"
                />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 text-lime-400 hover:bg-white/10"
              >
                <img
                  src="/tiktok.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6"
                />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 text-lime-400 hover:bg-white/10"
              >
                <img
                  src="/x.png"
                  alt=""
                  aria-hidden="true"
                  className="h-9 w-9"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;

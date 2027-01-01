import React from "react";
import { useState } from "react";

const DonateSec: React.FC = () => {
  "text-black text-sm md:text-lg mt-6 border-2 rounded-2xl px-3 py-1 ml-5 cursor-pointer bg-white";

  return (
    <section className="relative  pt-100  w-full bg-[#de0606] pb-5">
      <div className="rounded-xl absolute -top-26 left-1/2 translate-x-[-50%] max-w-250 w-full bg-[#fce8ea] px-8 pb-35 pt-15 md:px-12 overflow-x-hidden overflow-y-hidden">
        <div className="relative w-full  ">
          <div className="absolute top-0 -right-15">
            <img className=" opacity-40 " src="/handImage.png" alt="" />
          </div>
          <h2 className="text-3xl font-extrabold leading-none tracking-tight text-black md:text-4xl pb-3 capitalize ">
            Give to the Church
          </h2>
          <p className="text-black tracking-tight leading-normal text-sm  ">
            Your generosity keeps blessing lives, thank you for giving.
          </p>

          <div className="flex items-center gap-5 mt-5">
            <button className="text-black mt-6  border-0 rounded-lg px-4 py-2 cursor-pointer bg-white transition duration-300 hover:bg-red-500 hover:text-white">
              Give Now
            </button>

            <button className="text-white mt-6 border-0 rounded-lg px-5 py-2 cursor-pointer bg-[#de0606] transition duration-300 ">
              Building Project
            </button>
          </div>
        </div>
      </div>
      {/* color sits above the red layer */}
      <div className="px-6 md:px-10 lg:px-16 ">
        <div className=" grid gap-12 sm:grid-cols-2 lg:grid-cols-4 md:gap-20 lg:gap-30 ">
          <div>
            <img
              src="/logo.png"
              alt="The Elevation Church"
              className="h-20 w-auto"
            />

            <p className="mt1 text-sm">Making Greatness Common</p>

            <div className="mt-8 space-y-5 text-sm">
              <a
                href="mailto:rccgbuilderszone5@gmail.com"
                className="flex items-center gap-4  text-sm md:text-[16px]"
              >
                <span aria-hidden="true">✉</span>
                rccgbuilderszone5@gmail.com
              </a>

              <a
                href=""
                className="flex items-start gap-4  text-sm md:text-[16px]"
              >
                <span aria-hidden="true">⌖</span>
                <span>
                  28/30 Ilogbo Road, Along Coca-cola.
                  <br />
                  Oju-Ore Ota, Ogun State.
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
              <li>Sundays (Wonderful Service) : 8:30AM</li>
              <li>Tuesdays (Digging deep): 6PM</li>
              <li>Thursdays (Faith Clinic): 6PM</li>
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

        <div className="mt-16 border-t border-white/30 pt-2">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-lime-400 hover:bg-white/10"
              >
                <img
                  src="/instagram1.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-lime-400 hover:bg-white/10"
              >
                <img
                  src="/facebook.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6"
                />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-lime-400 hover:bg-white/10"
              >
                <img
                  src="/tiktok.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-lime-400 hover:bg-white/10"
              >
                <img
                  src="/x.png"
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-8"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonateSec;

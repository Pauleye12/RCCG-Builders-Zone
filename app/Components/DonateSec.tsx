import React from "react";
import { useState } from "react";

const DonateSec: React.FC = () => {
  "text-black text-sm md:text-lg mt-6 border-2 rounded-2xl px-3 py-1 ml-5 cursor-pointer bg-white";

  return (
    <section className="relative border-2 pt-8 border-cyan-100 w-full bg-white pb-50">
      {/* red bg behind content */}
      <div className="absolute inset-x-0 bottom-0 top-11.25 bg-linear-to-b from-[#c40000] to-[#990000] mt-9 " />

      {/* color sits above the red layer */}
      <div className="relative mx-auto max-w-350 px-4 pt-1">
        <div className="rounded-2xl bg-[#fce8ea] px-8 pb-24 pt-6 md:px-12">
          <h2 className="text-3xl font-extrabold leading-none tracking-tight text-black md:text-4xl pb-3">
            Give to Celebration Church
          </h2>
          <p className="text-black tracking-tight leading-normal text-sm max-w-87.5 ">
            Your generosity keeps blessing lives, thank you for giving.
          </p>

          <div className="flex mt-5">
            <button className="text-black text-[12px] uppercase md:text-sm mt-6  border-0 rounded-2xl px-3 py-1 cursor-pointer bg-white transition duration-300 hover:bg-red-400 hover:text-white">
              give now
            </button>

            <button className="text-black text-[12px]  uppercase md:text-sm mt-6 border-0 rounded-2xl px-5 py-1 cursor-pointer bg-white transition duration-300 hover:bg-red-400 hover:text-white ml-2.5">
              Building Project
            </button>
          </div>
        </div>

        <div>
          <p className="uppercase font-bold text-sm tracking-[6px] mt-30 text-center md:text-base text-short md:tracking-[12px]">
            Join our mailing list
          </p>

          <p className="w-full mx-auto my-7 md:w-112.5 text-sm text-center">
            We promise not to spam you, but send you edifying and amazing
            content regularly from RCCG builders regularly
          </p>

          <input
            type="text"
            placeholder="Email"
            className="text-black text-sm font-semibold bg-white items-center
               block mx-auto pl-2 pr-38 py-2 mt-28 border-0 rounded-md md:pr-124 "
          />

          <button className="text-black text-sm font-semibold bg-white items-center block mx-auto mt-8 px-35 md:px-78 py-2 border-0 rounded-md cursor-pointer transition duration-300 hover:bg-red-400 hover:text-white">
            Submit
          </button>
        </div>
      </div>
    </section>
  );
};

export default DonateSec;

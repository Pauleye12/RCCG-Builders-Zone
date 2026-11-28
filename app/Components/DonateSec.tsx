import React from "react";
import { useState } from "react";

// shared look for the buttons

const DonateSec: React.FC = () => {
  const buttonStyle =
    "text-black text-sm md:text-lg mt-6 border-2 rounded-2xl px-3 py-1 ml-5 cursor-pointer bg-white";

  return (
    <section className="relative border-2 pt-8 border-cyan-100 w-full bg-white pb-50">
      {/* red bg behind content (decorative only) */}
      <div className="absolute inset-x-0 bottom-0 top-[45px] bg-linear-to-b from-[#c40000] to-[#990000] mt-9 " />

      {/* content in normal flow, sits above the red layer */}
      <div className="relative mx-auto max-w-[1400px] px-4 pt-1">
        <div className="rounded-2xl bg-[#fce8ea] px-8 pb-24 pt-6 md:px-12">
          <h2 className="text-3xl font-extrabold leading-none tracking-tight text-black md:text-4xl pb-3">
            Give to Celebration Church
          </h2>
          <p className="text-black tracking-tight leading-normal text-sm max-w-[350px] ">
            Your generosity keeps blessing lives, thank you for giving.
          </p>

          <div className="flex mt-5 ml-[-20px]">
            <button className="text-black text-sm uppercase md:text-sm mt-6 border-0 rounded-2xl px-3 py-1 ml-5 cursor-pointer bg-white transition duration-300 hover:bg-red-400">
              give now
            </button>

            <button className="text-black text-sm  uppercase md:text-sm mt-6 border-0 rounded-2xl px-5 py-1 ml-5 cursor-pointer bg-white transition duration-300 hover:bg-red-400 ml-[10px]">
              Building Project
            </button>
          </div>
        </div>

        <div>
          <p className="uppercase font-bold text-sm tracking-[6px] mt-30 text-center md:text-base text-short md:tracking-[12px]">
            Join our mailing list
          </p>

          <p className="w-full mx-auto my-7 md:w-[450px] text-sm text-center">
            We promise not to spam you, but send you edifying and amazing
            content regularly from RCCG builders regularly
          </p>

          <input
            type="text"
            placeholder="Email"
            className="text-black font-semibold bg-white items-center
               block mx-auto pl-2 pr-25 py-1 mt-28 border-0 rounded-sm "
          />

          <button className="text-red-500 bg-white items-center block mx-auto mt-8 px-30 py-1 border-0 rounded-sm cursor-pointer transition duration-300 hover:bg-red-400 hover:text-white">
            Submit
          </button>
        </div>
      </div>
    </section>
  );
};

export default DonateSec;

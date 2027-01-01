import React from "react";

const Story: React.FC = () => {
  return (
    <section className="flex items-center bg-white w-full gap-7 justify-between md:gap-13 px-6 pt-35 pb-60 md:px-10 lg:px-16 border-t border-gray-300 ">
      <div className="relative aspect-square overflow-hidden rounded-[34px]  ">
        {/* put image */}
        <img
          src="/hero1.jpg"
          alt="Church testimony"
          className="h-full w-full max-w-[500px] object-cover"
        />
      </div>

      {/* Text Elements */}
      <div className="max-w-2xl mt-9 md:mt-13">
        <span className="rounded-full border border-[#de0606] px-5 py-2 text-sm font-semibold text-black  md:text-lg">
          Testimonies
        </span>

        <h1 className="mt-8 text-[27px] font-extrabold leading-tight tracking-tight text-black md:text-[45px]">
          Share Your Story of God's Goodness
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-black md:text-lg mb-3">
          Has God done something special in your life? Maybe it's a healing, a
          breakthrough, or an answered prayer. We'd love to hear your story and
          celebrate what God has done, whether you worship with us in person or
          online.
        </p>

        <a
          href="#share-testimony"
          className="mt-10 inline-flex items-center gap-6 rounded-xl bg-[#de0606] px-8 py-5 text-sm font-semibold text-white transition-transform duration-500 hover:scale-105 md:text-lg"
        >
          Share Your Testimony <span>›</span>
        </a>
      </div>
    </section>
  );
};

export default Story;

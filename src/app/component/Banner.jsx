import React from 'react'

const Banner = () => {
  return (
    <div>
    <div className="bg-slate-800 lg:min-h-[350px] min-h-72 relative lg:max-w-6xl max-w-3xl mx-auto rounded-sm">
  <div className="grid lg:grid-cols-2 w-full h-full absolute inset-0">
    <div className="p-4 relative max-lg:hidden overflow-hidden">
      <div className="w-full">
        <img
          src="https://readymadeui.com/images/payment-img.webp"
          className="object-contain w-5/6 h-full absolute top-10 left-0 right-0 m-auto"
          alt="img"
        />
      </div>
    </div>
    <div className="flex flex-col items-end justify-center text-right px-8 py-8 relative bg-[#262464] rounded-tl-[206px] z-20 before:absolute before:inset-0 before:!left-auto before:bg-[#293587] before:w-2/3 before:rounded-bl-[206px] before:-z-10">
      <h3 className="font-bold sm:text-4xl text-2xl text-yellow-400">
        Unlock Your Potential
      </h3>
      <p className="text-sm text-slate-300 mt-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <button
        type="button"
        className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 text-[15px] py-3.5 px-7 font-semibold rounded-sm cursor-pointer w-max mt-12"
      >
        Get Started
      </button>
    </div>
  </div>
</div>

    </div>
  )
}

export default Banner

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5EFE5]">
      <Helmet>
        <title>Page Not Found | Tanishq Indian Vegetarian Restaurant</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Animations (scoped to this page) */}
      <style>{`
        @keyframes nf-float {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50%      { transform: translateY(-14px) rotate(3deg); }
        }
        @keyframes nf-steam {
          0%   { opacity: 0;   transform: translateY(10px); }
          40%  { opacity: .85; }
          100% { opacity: 0;   transform: translateY(-24px); }
        }
        @keyframes nf-rise {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes nf-pop {
          0%   { opacity: 0; transform: scale(.6) rotate(-8deg); }
          70%  { transform: scale(1.06) rotate(2deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        .nf-float  { animation: nf-float 4.5s ease-in-out infinite; }
        .nf-steam  { animation: nf-steam 2.8s ease-in-out infinite; }
        .nf-steam-2 { animation-delay: .9s; }
        .nf-steam-3 { animation-delay: 1.8s; }
        .nf-rise   { opacity: 0; animation: nf-rise .8s ease-out forwards; }
        .nf-pop    { opacity: 0; animation: nf-pop .8s cubic-bezier(.2,.9,.3,1.2) forwards; }
        .nf-d1 { animation-delay: .15s; }
        .nf-d2 { animation-delay: .3s; }
        .nf-d3 { animation-delay: .45s; }
        .nf-d4 { animation-delay: .6s; }
        @media (prefers-reduced-motion: reduce) {
          .nf-float, .nf-steam, .nf-rise, .nf-pop { animation: none; opacity: 1; }
        }
      `}</style>

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 pb-20 pt-[200px] sm:px-8 sm:pt-[220px] lg:pb-24 lg:pt-[240px]">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-[#BD8747]/10 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-[#BD8747]/10 blur-[90px]" />

        <div className="relative mx-auto flex w-full max-w-[750px] flex-col items-center text-center">
          {/* 4 [plate] 4 */}
          <div
            className="flex items-center justify-center gap-1 sm:gap-3"
            aria-label="404"
          >
            <span className="nf-pop nf-d1 font-['Fraunces'] text-[110px] font-normal leading-none text-[#70451F] sm:text-[150px] lg:text-[190px]">
              4
            </span>

            {/* Plate acting as the "0" */}
            <div className="nf-pop nf-d2">
              <svg
                viewBox="0 0 200 220"
                className="nf-float h-[120px] w-[110px] sm:h-[165px] sm:w-[150px] lg:h-[210px] lg:w-[190px]"
                role="img"
                aria-label="A plate with steam"
              >
                {/* Steam */}
                <g
                  fill="none"
                  stroke="#BD8747"
                  strokeWidth="5"
                  strokeLinecap="round"
                >
                  <path className="nf-steam" d="M72 62 C62 48, 82 40, 72 26" />
                  <path className="nf-steam nf-steam-2" d="M100 58 C90 42, 110 32, 100 14" />
                  <path className="nf-steam nf-steam-3" d="M128 62 C118 48, 138 40, 128 26" />
                </g>

                {/* Plate */}
                <circle cx="100" cy="138" r="74" fill="#603912" />
                <circle cx="100" cy="138" r="60" fill="#F5EFE5" stroke="#BD8747" strokeWidth="3" />
                <circle
                  cx="100"
                  cy="138"
                  r="46"
                  fill="#FFFFFF"
                  stroke="#BD8747"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                />

                {/* Leaf */}
                <path
                  d="M100 160 C78 146, 82 118, 114 110 C122 138, 118 154, 100 160 Z"
                  fill="#70451F"
                />
                <path
                  d="M100 160 C102 140, 106 128, 114 110"
                  fill="none"
                  stroke="#F5EFE5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <span className="nf-pop nf-d3 font-['Fraunces'] text-[110px] font-normal leading-none text-[#70451F] sm:text-[150px] lg:text-[190px]">
              4
            </span>
          </div>

          {/* Eyebrow */}
          <span className="nf-rise nf-d3 mb-4 mt-6 font-['Work_Sans'] text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BD8747] sm:text-[13px]">
            Page Not Found
          </span>

          {/* Heading */}
          <h1 className="nf-rise nf-d3 font-['Fraunces'] text-[30px] font-normal leading-[1.2] tracking-[-0.02em] text-[#70451F] sm:text-[40px] md:text-[48px]">
            This dish isn&apos;t on our menu
          </h1>

          {/* Description */}
          <p className="nf-rise nf-d4 mt-5 max-w-[560px] font-['Work_Sans'] text-[15px] leading-[1.9] text-[#40372F]/80 sm:text-[17px]">
            The page you are looking for may have moved or no longer exists.
            Let&apos;s get you back to our 100% pure vegetarian kitchen.
          </p>

          {/* Divider */}
          <div className="nf-rise nf-d4 my-8 flex items-center gap-4">
            <span className="h-px w-12 bg-[#BD8747]/50" />
            <span className="h-2 w-2 rotate-45 bg-[#BD8747]" />
            <span className="h-px w-12 bg-[#BD8747]/50" />
          </div>

          {/* Buttons */}
          <div className="nf-rise nf-d4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[56px] items-center justify-center rounded-full bg-[#603912] px-9 py-4 font-['Work_Sans'] text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#855426] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#BD8747] focus:ring-offset-2"
            >
              Back to Home
            </Link>

            <Link
              to="/menu"
              className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-[#603912] px-9 py-4 font-['Work_Sans'] text-[14px] font-semibold text-[#603912] transition-all duration-300 hover:-translate-y-1 hover:bg-[#603912] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#BD8747] focus:ring-offset-2"
            >
              Explore Our Menu
            </Link>
          </div>

          <Link
            to="/#reserve-table"
            className="nf-rise nf-d4 mt-7 font-['Work_Sans'] text-xs tracking-wide text-[#40372F]/60 underline underline-offset-4 transition-colors hover:text-[#70451F]"
          >
            Or reserve a table
          </Link>
        </div>
      </main>
    </div>
  );
}
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function ThankYou() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5EFE5]">
      {/* Keep this page out of search results */}
      <Helmet>
        <title>Thank You | Tanishq Indian Vegetarian Restaurant</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* THANK YOU CONTENT */}
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 pb-20 pt-[200px] sm:px-8 sm:pt-[220px] lg:pb-24 lg:pt-[240px]">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-[#BD8747]/10 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-[#BD8747]/10 blur-[90px]" />

        {/* Content */}
        <div className="relative mx-auto flex w-full max-w-[750px] flex-col items-center text-center">
          {/* Success Icon */}
          <div className="mb-8 flex h-[90px] w-[90px] items-center justify-center rounded-full border border-[#BD8747]/30 bg-white shadow-sm sm:h-[105px] sm:w-[105px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-[#70451F] sm:h-12 sm:w-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Eyebrow */}
          <span className="mb-5 font-['Work_Sans'] text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BD8747] sm:text-[13px]">
            Reservation Request Received
          </span>

          {/* Heading */}
          <h1 className="font-['Fraunces'] text-[42px] font-normal leading-[1.15] tracking-[-0.025em] text-[#70451F] sm:text-[54px] md:text-[64px] lg:text-[72px]">
            Thank You!
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-[580px] font-['Work_Sans'] text-[15px] leading-[1.9] text-[#40372F]/80 sm:text-[17px]">
            Thank you for choosing Tanishq. Your reservation request has been
            received successfully. Our team will get in touch with you shortly
            to confirm your table.
          </p>

          {/* Decorative Divider */}
          <div className="my-9 flex items-center gap-4">
            <span className="h-px w-12 bg-[#BD8747]/50" />
            <span className="h-2 w-2 rotate-45 bg-[#BD8747]" />
            <span className="h-px w-12 bg-[#BD8747]/50" />
          </div>

          {/* Back to Home */}
          <Link
            to="/"
            className="group inline-flex min-h-[58px] items-center justify-center gap-4 rounded-full bg-[#603912] px-9 py-4 font-['Work_Sans'] text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#855426] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#BD8747] focus:ring-offset-2 sm:px-11"
          >
            Back to Home
            <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>

          <p className="mt-7 font-['Work_Sans'] text-xs tracking-wide text-[#40372F]/55">
            We look forward to welcoming you at Tanishq.
          </p>
        </div>
      </main>
    </div>
  );
}
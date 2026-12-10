import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyHOSjSYxraocj4Wl_RtkaotRr0cAJoXZzEg9CiDFyVuUD77SFFCANcpBs0r-r7VPfdzg/exec";

const ReservationSection = () => {
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState(false);

  // CAPTCHA
  const generateCaptcha = () => {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

    return Array.from({ length: 6 }, () =>
      characters[Math.floor(Math.random() * characters.length)]
    ).join("");
  };

  const [captchaCode, setCaptchaCode] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState("");

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput("");
    setCaptchaError("");
  };
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      name: "",
      phone: "",
      date: "",
      guests: "",
      branch: "",
      message: "",
    },
  });

  // Today's date in YYYY-MM-DD format.
  const today = new Date();

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Submit reservation to Google Apps Script.
  const onSubmit = async (data) => {
    // CAPTCHA validation
    if (captchaInput.trim() !== captchaCode) {
      setCaptchaError("Invalid CAPTCHA. Please try again.");
      setCaptchaCode(generateCaptcha());
      setCaptchaInput("");
      return;
    }

    setCaptchaError("");
    setSubmitMessage("");
    setSubmitError(false);

    if (
      !GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/macros/s/") ||
      !GOOGLE_SCRIPT_URL.endsWith("/exec")
    ) {
      setSubmitError(true);
      setSubmitMessage(
        "Google Apps Script URL is invalid. Please check your Web App URL.",
      );
      return;
    }

    const reservationData = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      date: data.date,
      guests: Number(data.guests),
      branch:
        data.branch === "ho-chi-minh" ? "Ho Chi Minh City" : "Da Nang City",
      message: data.message.trim(),
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(reservationData),
      });
      navigate("/thank-you");
      /*
       * With no-cors, the response cannot be read.
       * This means the request being sent does not guarantee
       * that Google Apps Script successfully sent the email.
       */
      // setSubmitMessage(
      //   "Your reservation request has been submitted. Our team will contact you to confirm your reservation.",
      // );

      reset();
      // Reset CAPTCHA after submission
      setCaptchaInput("");
      setCaptchaCode(generateCaptcha());
      setCaptchaError("");
    } catch (error) {
      console.error("Reservation submission error:", error);

      setSubmitError(true);
      setSubmitMessage(
        "Unable to submit your reservation. Please check your internet connection and try again.",
      );
    }
  };

  const labelClass =
    "mb-[9px] block font-['Work_Sans'] text-[16px] font-semibold leading-[1.4] text-[#40372F]";

  const inputClass =
    "h-[63px] w-full rounded-[12px] border border-transparent bg-[#F5EFE5] px-[22px] font-['Work_Sans'] text-[16px] text-[#40372F] outline-none transition-colors duration-300 placeholder:text-[#A69E93] focus:border-[#BD8747] focus:bg-white";

  const errorClass = "mt-2 font-['Work_Sans'] text-[12px] text-red-600";

  return (
    <section
      id="reserve-table"
      className="w-full bg-[#F5EFE5] px-4 py-[60px] sm:px-6 sm:py-[70px] lg:px-8 lg:py-[78px]"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <h2 className="mb-[34px] text-center font-['Fraunces'] text-[34px] font-normal leading-[1.2] text-[#70451F] sm:mb-[42px] sm:text-[42px] md:text-[48px] lg:mb-[52px] lg:text-[60px]">
          Reserve Your Table
        </h2>

        {/* Reservation Form Container */}
        <div className="mx-auto max-w-[900px] min-w-0 rounded-[16px] bg-white p-5 shadow-sm sm:p-7 lg:p-[32px] xl:p-[36px]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            onChange={() => {
              setSubmitMessage("");
              setSubmitError(false);
            }}
            noValidate
            className="flex h-full flex-col"
          >
            <div className="grid grid-cols-1 gap-x-[30px] gap-y-[28px] sm:grid-cols-2 lg:gap-x-[30px]">
              {/* Name */}
              <div className="min-w-0">
                <label htmlFor="reservation-name" className={labelClass}>
                  Your Name
                </label>

                <input
                  id="reservation-name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  {...register("name", {
                    required: "Please enter your name.",
                    minLength: {
                      value: 2,
                      message: "Name must contain at least 2 characters.",
                    },
                  })}
                  className={`${inputClass} ${errors.name ? "border-red-500" : ""
                    }`}
                />

                {errors.name && (
                  <p className={errorClass} role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="min-w-0">
                <label htmlFor="reservation-phone" className={labelClass}>
                  Your Phone Number
                </label>

                <input
                  id="reservation-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  {...register("phone", {
                    required: "Please enter your phone number.",
                    pattern: {
                      value: /^[0-9]{7,15}$/,
                      message: "Please enter a valid phone number.",
                    },
                    onChange: (e) => {
                      // অক্ষর টাইপ করলে তা তৎক্ষণাৎ মুছে শুধুমাত্র সংখ্যা (0-9) রাখবে
                      e.target.value = e.target.value.replace(/[^0-9]/g, "");
                    },
                  })}
                  className={`${inputClass} ${errors.phone ? "border-red-500" : ""
                    }`}
                />

                {errors.phone && (
                  <p className={errorClass} role="alert">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Reservation Date */}
              <div className="min-w-0">
                <label htmlFor="reservation-date" className={labelClass}>
                  Date
                </label>

                <input
                  id="reservation-date"
                  type="date"
                  min={minDate}
                  aria-invalid={Boolean(errors.date)}
                  {...register("date", {
                    required: "Please select a reservation date.",
                    validate: (value) =>
                      value >= minDate ||
                      "Please select today or a future date.",
                  })}
                  className={`${inputClass} [color-scheme:light] ${errors.date ? "border-red-500" : ""
                    }`}
                />

                {errors.date && (
                  <p className={errorClass} role="alert">
                    {errors.date.message}
                  </p>
                )}
              </div>

              {/* Number of Guests */}
              <div className="min-w-0">
                <label htmlFor="reservation-guests" className={labelClass}>
                  Number of guests
                </label>

                <input
                  id="reservation-guests"
                  type="number"
                  min="1"
                  max="50"
                  step="1"
                  placeholder="Enter number of guests"
                  aria-invalid={Boolean(errors.guests)}
                  {...register("guests", {
                    required: "Please enter the number of guests.",
                    setValueAs: (value) => (value === "" ? "" : Number(value)),
                    validate: (value) =>
                      (Number.isInteger(value) && value >= 1 && value <= 50) ||
                      "Enter a whole number between 1 and 50.",
                  })}
                  className={`${inputClass} ${errors.guests ? "border-red-500" : ""
                    }`}
                />

                {errors.guests && (
                  <p className={errorClass} role="alert">
                    {errors.guests.message}
                  </p>
                )}
              </div>

              {/* Select Branch */}
              <div className="min-w-0 sm:col-span-2">
                <label htmlFor="reservation-branch" className={labelClass}>
                  Select Branch
                </label>

                <select
                  id="reservation-branch"
                  aria-invalid={Boolean(errors.branch)}
                  {...register("branch", {
                    required: "Please select a restaurant branch.",
                    validate: (value) =>
                      ["ho-chi-minh", "da-nang"].includes(value) ||
                      "Please select a valid restaurant branch.",
                  })}
                  className={`${inputClass} cursor-pointer [color-scheme:light] ${errors.branch ? "border-red-500" : ""
                    }`}
                >
                  <option value="">Choose a branch</option>
                  <option value="ho-chi-minh">Ho Chi Minh City</option>
                  <option value="da-nang">Da Nang City</option>
                </select>

                {errors.branch && (
                  <p className={errorClass} role="alert">
                    {errors.branch.message}
                  </p>
                )}
              </div>
            </div>

            {/* Additional Message */}
            <div className="mt-[30px] flex flex-1 flex-col">
              <label htmlFor="reservation-message" className={labelClass}>
                Tell Us Something
              </label>

              <textarea
                id="reservation-message"
                placeholder="Tell us something"
                aria-invalid={Boolean(errors.message)}
                {...register("message", {
                  maxLength: {
                    value: 1000,
                    message: "Message cannot exceed 1000 characters.",
                  },
                })}
                className={`min-h-[200px] w-full flex-1 resize-y rounded-[12px] border border-transparent bg-[#F5EFE5] px-[22px] py-[20px] font-['Work_Sans'] text-[16px] leading-[1.6] text-[#40372F] outline-none transition-colors duration-300 placeholder:text-[#A69E93] focus:border-[#BD8747] focus:bg-white sm:min-h-[240px] lg:min-h-[280px] ${errors.message ? "border-red-500" : ""
                  }`}
              />

              {errors.message && (
                <p className={errorClass} role="alert">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* CAPTCHA */}
            <div className="mt-[30px]">
              <label
                htmlFor="captcha-input"
                className={labelClass}
              >
                Security Verification <span className="text-red-500">*</span>
              </label>

              {/* CAPTCHA Display and Refresh */}
              <div className="mb-3 flex items-center gap-3">

                {/* CAPTCHA Code */}
                <div
                  className="flex h-[56px] min-w-0 flex-1 items-center justify-center gap-1 overflow-hidden rounded-[16px] bg-black px-3 text-xl font-bold tracking-[0.25em] text-white select-none"
                  aria-label="CAPTCHA code"
                >
                  {captchaCode.split("").map((char, index) => (
                    <span
                      key={index}
                      className={
                        index % 2 === 0
                          ? "rotate-[-5deg]"
                          : "rotate-[5deg]"
                      }
                    >
                      {char}
                    </span>
                  ))}
                </div>

                {/* Refresh Button */}
                <button
                  type="button"
                  onClick={refreshCaptcha}
                  className="flex h-[56px] shrink-0 items-center justify-center gap-2 rounded-[16px] bg-[#EAB333] px-4 font-['Work_Sans'] text-sm font-semibold text-black transition-colors duration-300 hover:bg-[#D9A21F] sm:px-5"
                  aria-label="Refresh CAPTCHA"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 4v5h5M20 20v-5h-5M5.5 9A7 7 0 0118 6l2 3M18.5 15A7 7 0 016 18l-2-3"
                    />
                  </svg>

                  Refresh
                </button>
              </div>

              {/* CAPTCHA Input */}
              <input
                id="captcha-input"
                type="text"
                value={captchaInput}
                onChange={(e) => {
                  setCaptchaInput(e.target.value);
                  setCaptchaError("");
                }}
                placeholder="Enter Captcha"
                autoComplete="off"
                spellCheck="false"
                maxLength={6}
                className={`${inputClass} ${captchaError ? "border-red-500" : ""
                  }`}
                aria-invalid={Boolean(captchaError)}
                aria-describedby={
                  captchaError ? "captcha-error" : undefined
                }
              />

              {/* CAPTCHA Error */}
              {captchaError && (
                <p
                  id="captcha-error"
                  className={errorClass}
                  role="alert"
                >
                  {captchaError}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="mt-[28px]">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[62px] cursor-pointer items-center justify-center rounded-full bg-[#603912] px-[34px] py-[16px] font-['Work_Sans'] text-[16px] font-medium text-white transition-all duration-300 hover:bg-[#855426] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#BD8747] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Request Reservation"}
              </button>
            </div>

            {/* Submission Message */}
            {submitMessage && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-4 font-['Work_Sans'] text-[14px] leading-relaxed ${submitError ? "text-red-600" : "text-[#70451F]"
                  }`}
              >
                {submitMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;

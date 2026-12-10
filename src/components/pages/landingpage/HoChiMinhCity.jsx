import React from "react";
import { Helmet } from "react-helmet-async";

// Import your existing Home Page components
// Update these paths according to your actual project structure.
// import MenuSection from "../components/home/MenuSection";
// import GallerySection from "../components/home/GallerySection";
import RestaurantGlimpse from "../home/components/RestaurantGlimpse";
import AuthenticFlavours from "../home/components/AuthenticFlavours";

const branch = {
  name: "Ho Chi Minh City",
  address: "District 1, Ho Chi Minh City, Vietnam",

  phone: "+84775019036",
  whatsapp: "+919328695463",

  mapUrl: "google.com/maps?cid=6812549161181770272&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF",
};

// const menuCategories = [
//   {
//     number: "01",
//     title: "North Indian",
//     description:
//       "Discover rich curries, aromatic gravies, freshly prepared breads and traditional Indian flavours.",
//   },
//   {
//     number: "02",
//     title: "South Indian",
//     description:
//       "Enjoy authentic dosas, idlis and traditional South Indian vegetarian specialities.",
//   },
//   {
//     number: "03",
//     title: "Jain Cuisine",
//     description:
//       "Enjoy Jain-friendly food options prepared according to your dietary preferences.",
//   },
//   {
//     number: "04",
//     title: "Indian Thalis",
//     description:
//       "Experience a delightful selection of traditional vegetarian dishes served together.",
//   },
// ];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">

      <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9b754b]">
        {eyebrow}
      </span>

      <h2 className="font-serif text-3xl leading-tight text-[#422b1b] sm:text-4xl md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#796b5d] md:text-base">
          {description}
        </p>
      )}

    </div>
  );
}

function LocationButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3">

      <a
        href={`tel:${branch.phone}`}
        className="rounded-full bg-[#482b17] px-6 py-3.5 text-xs font-semibold text-white transition duration-300 hover:bg-[#70451f]"
      >
        Call Restaurant
      </a>

      <a
        href={`https://wa.me/${branch.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-[#795638] px-6 py-3.5 text-xs font-semibold text-[#482b17] transition duration-300 hover:bg-[#482b17] hover:text-white"
      >
        WhatsApp Us
      </a>

      <a
        href="/#reservation"
        className="rounded-full bg-[#e7bd57] px-6 py-3.5 text-xs font-semibold text-[#422b1b] transition duration-300 hover:bg-[#d9a937]"
      >
        Reserve a Table
      </a>

    </div>
  );
}

export default function HoChiMinhCity() {

  return (
    <>
      {/* SEO META TAGS */}

      <Helmet>

        <title>
          Pure Veg Indian Restaurant in Ho Chi Minh City | Tanishq
        </title>

        <meta
          name="description"
          content="Visit Tanishq, a 100% pure vegetarian and Jain-friendly Indian restaurant in District 1, Ho Chi Minh City. Enjoy authentic North Indian, South Indian cuisine and traditional Indian thalis."
        />

        <meta
          name="keywords"
          content="Pure Veg Indian Restaurant Ho Chi Minh City, Jain Food Ho Chi Minh City, Vegetarian Restaurant District 1, North Indian Restaurant Vietnam, South Indian Restaurant Ho Chi Minh City"
        />

        <link
          rel="canonical"
          href="https://tanishqindianrestaurant.com/ho-chi-minhcity/"
        />

      </Helmet>


      <main className="overflow-hidden bg-[#faf7f0] text-[#422b1b]">


        {/* =====================================
            HERO BANNER
        ===================================== */}

        <section className="relative flex min-h-[650px] items-center overflow-hidden bg-[#302116] pt-28 md:min-h-[800px] md:pt-36">

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=90"
    alt="Restaurant dining experience in Ho Chi Minh City"
    className="absolute inset-0 h-full w-full object-cover object-center"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/15" />

  {/* Hero Content */}
  <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 py-20 md:px-16 lg:px-24">

    <div className="max-w-5xl">

      {/* Location Badge */}
      <span className="mb-7 inline-flex rounded-full border border-white/40 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.3em] text-white">
        Welcome to Tanishq · District 1
      </span>

      {/* Main Heading */}
      <h1
        className="max-w-5xl text-5xl font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl md:text-7xl lg:text-[88px]"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        Pure Vegetarian Indian Dining{" "}
        <span className="italic font-normal text-[#e9c77c]">
          in Ho Chi Minh City.
        </span>
      </h1>

      {/* Description */}
      <p className="mt-8 max-w-xl text-sm leading-8 text-white/85 md:text-base md:leading-9">

        Experience the authentic taste of India with 100% pure
        vegetarian cuisine and Jain-friendly food options,
        thoughtfully prepared for every dining experience.

      </p>

      {/* CTA Buttons */}
      <div className="mt-9 flex flex-wrap items-center gap-4">

        <a
          href="tel:+849XXXXXXXX"
          className="rounded-full bg-[#482b17] px-7 py-4 text-xs font-semibold text-white transition duration-300 hover:bg-[#70451f]"
        >
          Call Restaurant
        </a>

        <a
          href="https://wa.me/849XXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/50 px-7 py-4 text-xs font-semibold text-white transition duration-300 hover:bg-white hover:text-[#422b1b]"
        >
          WhatsApp Us
        </a>

        <a
          href="/#reservation"
          className="rounded-full bg-[#e7bd57] px-7 py-4 text-xs font-semibold text-[#422b1b] transition duration-300 hover:bg-[#f1d18a]"
        >
          Reserve a Table
        </a>

      </div>

    </div>

  </div>

  {/* Bottom Right Signature */}
  <div className="absolute bottom-9 right-8 z-10 hidden text-right text-white/90 md:block lg:right-12">

    <span
      className="block text-3xl italic"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      A Taste of India
    </span>

    <span className="mt-2 block text-[10px] uppercase tracking-[0.3em]">
      Served with Heart
    </span>

  </div>

</section>



        {/* =====================================
            INTRODUCTION
        ===================================== */}

        <section className="px-6 py-20 md:py-28">

          <SectionHeading
            eyebrow="Our Culinary Philosophy"
            title="A Celebration of Pure Vegetarian Indian Cuisine"
            description="At Tanishq, we bring the rich culinary heritage of India to Ho Chi Minh City. Every dish celebrates authentic ingredients, traditional recipes and the warmth of Indian hospitality."
          />


          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto mb-7 h-px w-20 bg-[#c6a46c]" />

            <p className="font-serif text-lg italic leading-9 text-[#806b56] md:text-xl">

              "100% Pure Vegetarian. Thoughtfully prepared Jain-friendly
              options. Authentic North and South Indian flavours."

            </p>


            <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-[#a58a6c]">
              The Tanishq Experience
            </p>

          </div>

        </section>



        {/* =====================================
            ABOUT RESTAURANT
        ===================================== */}

        <section className="bg-[#f1e7d8] px-6 py-20 md:py-24">

          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-20">


            {/* RESTAURANT IMAGE */}

            <div className="relative">

              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85"
                alt="Elegant restaurant dining experience"
                loading="lazy"
                className="h-[350px] w-full rounded-sm object-cover md:h-[480px]"
              />

              <div className="absolute -bottom-5 -right-4 hidden h-32 w-32 border border-[#b99b73] md:block" />

            </div>



            {/* ABOUT CONTENT */}

            <div>

              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9b754b]">

                Our Ho Chi Minh City Restaurant

              </span>


              <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">

                Where Indian

                <br />

                Traditions Meet

                <br />

                Vietnamese Hospitality

              </h2>


              <p className="mt-7 text-sm leading-8 text-[#796b5d]">

                Discover a welcoming dining destination in District 1,
                Ho Chi Minh City. Our restaurant brings together the
                flavours of traditional Indian vegetarian cooking and
                a warm atmosphere for families, friends and food lovers.

              </p>


              <p className="mt-4 text-sm leading-8 text-[#796b5d]">

                From flavourful North Indian curries to comforting
                South Indian favourites, discover the variety of
                vegetarian cuisine at Tanishq.

              </p>


              <div className="mt-8">

                <a
                  href="/menu"
                  className="inline-flex rounded-full bg-[#482b17] px-7 py-3.5 text-xs font-semibold text-white transition hover:bg-[#70451f]"
                >
                  Explore Our Menu
                </a>

              </div>

            </div>

          </div>

        </section>



        {/* =====================================
            PURE VEG & JAIN SECTION
        ===================================== */}

        <section className="px-6 py-20 md:py-28">

          <SectionHeading
            eyebrow="Food Made with Care"
            title="100% Pure Veg & Jain-Friendly Dining"
            description="A welcoming place for vegetarian food lovers, offering authentic Indian flavours and Jain-friendly food options."
          />


          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">


            {/* PURE VEGETARIAN */}

            <div className="rounded-sm bg-[#f0e6d7] p-8 md:p-12">

              <span className="font-serif text-4xl text-[#b08b5c]">
                01
              </span>


              <h3 className="mt-6 font-serif text-3xl">
                100% Pure Vegetarian
              </h3>


              <p className="mt-5 text-sm leading-8 text-[#796b5d]">

                Discover an extensive selection of vegetarian Indian
                dishes prepared with carefully selected ingredients
                and traditional cooking methods.

              </p>

            </div>



            {/* JAIN FOOD */}

            <div className="rounded-sm bg-[#f0e6d7] p-8 md:p-12">

              <span className="font-serif text-4xl text-[#b08b5c]">
                02
              </span>


              <h3 className="mt-6 font-serif text-3xl">
                Jain-Friendly Options
              </h3>


              <p className="mt-5 text-sm leading-8 text-[#796b5d]">

                Enjoy Jain-friendly food options prepared according
                to your dietary preferences. Please inform our
                restaurant team about your requirements while ordering.

              </p>

            </div>

          </div>

        </section>







        {/* =====================================
            EXISTING HOME PAGE MENU COMPONENT
        ===================================== */}

        <section>

          <AuthenticFlavours/>

        </section>



        {/* =====================================
            EXISTING HOME PAGE GALLERY COMPONENT
        ===================================== */}

        <section>

          <RestaurantGlimpse/>

        </section>



        {/* =====================================
            LOCATION & GOOGLE MAP
        ===================================== */}


<section
  id="location"
  className="bg-[#f1e7d8] px-6 py-20 md:py-28"
>
  {/* SECTION HEADING */}

  <SectionHeading
    eyebrow="Find Us in Vietnam"
    title="Visit Our Ho Chi Minh City Restaurant"
    description="Join us for an authentic Indian vegetarian dining experience in District 1, Ho Chi Minh City."
  />

  <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

    {/* LEFT SIDE - LOCATION DETAILS */}

    <div className="flex flex-col justify-center">

      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9b754b]">
        Tanishq Indian Restaurant
      </span>

      <h3
        className="mt-5 text-4xl leading-tight text-[#422b1b] md:text-5xl"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        A Place to Enjoy
        <br />
        Authentic Indian Flavours
      </h3>

      <p className="mt-6 max-w-md text-sm leading-8 text-[#796b5d]">
        Experience the warmth of Indian hospitality and discover
        delicious 100% pure vegetarian cuisine with Jain-friendly
        food options at our Ho Chi Minh City restaurant.
      </p>

      {/* ADDRESS */}

      <div className="mt-9 border-t border-[#d7c6ad] pt-7">

        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b754b]">
          Visit Our Restaurant
        </span>

        <p className="mt-3 text-sm leading-7 text-[#796b5d]">
          {branch.address}
        </p>

      </div>

      {/* CONTACT */}

      <div className="mt-6">

        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b754b]">
          Contact Us
        </span>

        <p className="mt-3 text-sm text-[#796b5d]">
          {branch.phone}
        </p>

      </div>

      {/* CTA BUTTONS */}

      <div className="mt-8">
        <LocationButtons />
      </div>

      {/* DIRECTIONS */}

      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          branch.address
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#80572e] underline underline-offset-4"
      >
        Get Directions <span>→</span>
      </a>

    </div>


    {/* RIGHT SIDE - GOOGLE MAP */}

    <div className="relative">

      <div className="h-[400px] w-full overflow-hidden rounded-sm bg-[#e8dece] shadow-lg md:h-[500px]">

        <iframe
          src={`https://maps.google.com/maps?q=${encodeURIComponent(
            branch.address
          )}&output=embed`}
          width="100%"
          height="100%"
          style={{
            border: 0,
          }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Tanishq Indian Restaurant - Ho Chi Minh City Location"
          className="h-full w-full"
        />

      </div>

      {/* DECORATIVE BORDER */}

      <div className="pointer-events-none absolute -bottom-5 -right-5 -z-0 hidden h-32 w-32 border-b border-r border-[#b99b73] md:block" />

    </div>

  </div>

</section>




        {/* =====================================
            FINAL CALL TO ACTION
        ===================================== */}

        <section className="relative overflow-hidden bg-[#382316] px-6 py-24 text-center md:py-32">

          <div className="relative mx-auto max-w-3xl">

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6b77d]">

              Experience Tanishq

            </span>


            <h2 className="mt-6 font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">

              A Taste of India,

              <br />

              <span className="italic text-[#e5c58a]">
                Served with Heart.
              </span>

            </h2>


            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/65">

              Experience authentic Indian vegetarian cuisine and
              warm hospitality at our Ho Chi Minh City restaurant.
              We look forward to welcoming you.

            </p>


            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <a
                href="/#reservation"
                className="rounded-full bg-[#e6bd65] px-8 py-4 text-xs font-semibold text-[#382316] transition hover:bg-white"
              >
                Reserve Your Table
              </a>


              <a
                href={`https://wa.me/${branch.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/40 px-8 py-4 text-xs font-semibold text-white transition hover:bg-white hover:text-[#382316]"
              >
                Contact on WhatsApp
              </a>

            </div>

          </div>

        </section>


      </main>
    </>
  );
}
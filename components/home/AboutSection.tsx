"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

const fadeBottom: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.2,
    },
  },
};

const stats = [
  { value: "1000+", label: "Doors Delivered" },
  { value: "100%", label: "Handcrafted" },
  { value: "25+", label: "Years Experience" },
  { value: "8", label: "Door Categories" },
];

const stars = Array.from({ length: 5 });

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF9] via-[#F8F3EA] to-[#EFE3CF] py-16 md:py-24 xl:py-32"
    >
      {/* Decorative Blur */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#C89B3C]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#C89B3C]/10 blur-3xl" />

      <Container className="relative z-10 max-w-[1540px]">
        <div className="grid items-center gap-10 md:gap-14 xl:grid-cols-[minmax(0,680px)_1fr]">

          {/* IMAGE */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative mx-auto w-full max-w-[680px]"
          >
            <div className="relative rounded-[28px] bg-white p-3 shadow-[0_30px_80px_rgba(0,0,0,.12)] sm:p-5 md:rounded-[36px] md:p-6">

              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FAF7F2] via-[#F3ECE0] to-[#E9DAC1] md:rounded-[28px]">

                <Image
                  src="https://res.cloudinary.com/pnvdzj9w/image/upload/f_auto,q_auto/v1785164298/ProfileBU0_jr73l6.png"
                  alt="Premium handcrafted wooden door by Mata Mauli Industries"
                  fill
                  sizes="(max-width:768px)100vw,(max-width:1200px)60vw,680px"
                  className="object-contain p-2 sm:p-4"
                />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 md:contents">
                {/* Rating Card */}
                <motion.div
                  variants={fadeLeft}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="static rounded-2xl border border-[#E7DBC7] bg-white/90 p-4 shadow-xl backdrop-blur-lg md:absolute md:left-0 md:top-8 md:-translate-x-8 md:p-5"
                >
                  <div className="flex gap-1 text-[#C89B3C]">
                    {stars.map((_, index) => (
                      <Star
                        key={index}
                        size={16}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-6 text-gray-600 md:mt-4">
                    Trusted by <strong>1000+</strong>
                    <br />
                    luxury homes across India.
                  </p>
                </motion.div>

                {/* Experience Card */}
                <motion.div
                  variants={fadeBottom}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="static rounded-[22px] border border-[#E7DBC7] bg-white/90 px-5 py-4 shadow-xl backdrop-blur-lg md:absolute md:bottom-4 md:right-0 md:translate-x-8 md:translate-y-8 md:rounded-[28px] md:px-8 md:py-8"
                >
                  <p className="font-serif text-4xl font-light text-[#C89B3C] md:text-6xl">
                    25+
                  </p>

                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-gray-500 md:mt-4 md:tracking-[0.25em]">
                    Years of
                    <br />
                    Craftsmanship
                  </p>
                </motion.div>
              </div>

            </div>
          </motion.div>

          {/* CONTENT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mx-auto max-w-[700px]"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-[#C89B3C]">
              OUR LEGACY
            </span>

            <h2 className="mt-5 font-serif text-3xl leading-tight text-[#1B1B1B] sm:text-4xl md:mt-6 md:text-5xl lg:text-6xl">
              Handcrafted in Nashik.
              <span className="mt-3 block italic text-[#C89B3C]">
                Loved across India.
              </span>
            </h2>

            <div className="mt-7 h-px w-28 bg-[#D7BE8E] md:mt-10 md:w-36" />

            <p className="mt-7 text-base leading-8 text-[#5F5F5F] md:mt-10 md:text-lg md:leading-9">
              Founded by{" "}
              <strong className="text-[#1B1B1B]">
                Shri Ramesh Dhadawad
              </strong>
              , Mata Mauli Industries is a family-run atelier of master
              craftsmen based near Maruti Mandir, Taked BK, Igatpuri.
              For over two decades we have built a reputation for creating
              premium handcrafted wooden doors that combine timeless design,
              durability, and unmatched craftsmanship.
            </p>

            <p className="mt-6 text-base leading-8 text-[#5F5F5F] md:mt-8 md:text-lg md:leading-9">
              Every Mata Mauli door is crafted from carefully selected timber,
              precision joinery, and premium hardware. Our doors are designed
              not just for today - but for generations to come.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:mt-16 md:grid-cols-4">

              {stats.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{
                    y: -6,
                    scale: 1.03,
                  }}
                  transition={{
                    duration: .25,
                  }}
                  className="min-w-0 rounded-2xl border border-[#E8DED0] bg-white p-4 shadow-sm hover:shadow-xl sm:p-5 md:p-6"
                >
                  <p className="font-serif text-3xl text-[#1B1B1B] md:text-4xl">
                    {item.value}
                  </p>

                  <p className="mt-3 text-[0.65rem] uppercase leading-4 tracking-[0.14em] text-gray-500 sm:text-xs sm:tracking-[0.18em] md:tracking-[0.22em]">
                    {item.label}
                  </p>
                </motion.div>
              ))}

            </div>

            {/* Button */}
            <div className="mt-10 md:mt-16">

              <Button
                href="/#collection"
                className="group h-14 w-full bg-[#C89B3C] px-8 text-[#1B1B1B] shadow-lg hover:bg-[#B8892D] hover:text-white sm:w-auto md:h-16 md:px-10"
              >
                View Collection

                <ArrowRight
                  size={18}
                  className="ml-3 transition-transform duration-300 group-hover:translate-x-2"
                />

              </Button>

            </div>

          </motion.div>

        </div>
      </Container>
    </section>
  );
}

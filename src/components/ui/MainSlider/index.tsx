"use client";
import "swiper/css";
import "./styles.scss";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui";
import { IMAGE_BREAKPOINTS } from "@/utils";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import type { MainSliderProps } from "./types";

export function MainSlider({ banners }: MainSliderProps) {
    return (
        <div className="container slider-container">
            <Swiper
                loop
                centeredSlides
                centeredSlidesBounds
                autoplay={{ delay: 5000 }}
                modules={[Navigation, Pagination, Autoplay]}
                navigation={{
                    prevEl: ".swiper-btn-prev",
                    nextEl: ".swiper-btn-next",
                }}
                pagination={{ clickable: true }}
                slidesPerView={1}
                breakpoints={{
                    0: {
                        slidesPerView: 1.1,
                        spaceBetween: 8,
                    },
                    630: {
                        slidesPerView: 1.5,
                        spaceBetween: 8,
                    },
                    960: {
                        slidesPerView: 1,
                    },
                }}
            >
                {banners.map(({ id, link, imgUrl, sizes }, index) => (
                    <SwiperSlide key={id}>
                        <Link href={link} className="banner">
                            <picture className="banner__picture">
                                {sizes.map(({ src, breakpoint }, index) => (
                                    <source
                                        key={index}
                                        srcSet={src}
                                        media={IMAGE_BREAKPOINTS[breakpoint]}
                                    />
                                ))}
                              
                                <Image
                                    priority
                                    src={imgUrl}
                                    width={1240}
                                    height={410}
                                    alt={`${index}-banner`}
                                />
                            </picture>
                        </Link>
                    </SwiperSlide>
                ))}

                <button className="swiper-btn swiper-btn-prev">
                    <Icon.arrowLeft />
                </button>
                <button className="swiper-btn swiper-btn-next">
                    <Icon.arrowRight />
                </button>
            </Swiper>
        </div>
    );
}

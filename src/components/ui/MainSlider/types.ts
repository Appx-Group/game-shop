type TSize = {
    breakpoint: "lg" | "sm";
    src: string;
};

type TBanner = {
    id: number;
    link: string;
    sizes: TSize[];
    imgUrl: string;
    status: "ACTIVE" | "INACTIVE";
};

interface MainSliderProps {
    banners: TBanner[];
}

export type { TBanner, MainSliderProps };

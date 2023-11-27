import { GamesList } from "../components/list";
import { Button, Section } from "../components/ui";
import { MainSlider } from "../components/ui/MainSlider";
import { FETCH_AMOUNT } from "../utils";

export default function Home() {
    const banners = [
        {
            id: 1,
            link: "/",
            sizes: [
                {
                    breakpoint: "lg",
                    src: "https://wstatic-prod.pubg.com/web/live/static/og/img-og-pubg.jpg",
                },
                {
                    breakpoint: "sm",
                    src: "https://xxboxnews.blob.core.windows.net/prod/sites/2/2022/10/Hero-Image-af39fb67a36d927dcd19.jpg",
                },
            ],
            imgUrl: "https://images.uzum.uz/clbmfp5ennt861iq308g/main_page_banner.jpg",
            status: "ACTIVE",
        },
        {
            id: 2,
            link: "/",
            sizes: [
                {
                    breakpoint: "lg",
                    src: "https://images.uzum.uz/clbmfp5ennt861iq308g/main_page_banner.jpg",
                },
                {
                    breakpoint: "sm",
                    src: "https://images.uzum.uz/clbmg5t6sfhgee0m5520/main_page_banner.jpg",
                },
            ],
            imgUrl: "https://images.uzum.uz/clbmfp5ennt861iq308g/main_page_banner.jpg",
            status: "ACTIVE",
        },
        {
            id: 3,
            link: "/",
            sizes: [
                {
                    breakpoint: "lg",
                    src: "https://images.uzum.uz/clbmfp5ennt861iq308g/main_page_banner.jpg",
                },
                {
                    breakpoint: "sm",
                    src: "https://images.uzum.uz/clbmg5t6sfhgee0m5520/main_page_banner.jpg",
                },
            ],
            imgUrl: "https://images.uzum.uz/clbmfp5ennt861iq308g/main_page_banner.jpg",
            status: "ACTIVE",
        },
        {
            id: 4,
            link: "/",
            sizes: [
                {
                    breakpoint: "lg",
                    src: "https://images.uzum.uz/clbmfp5ennt861iq308g/main_page_banner.jpg",
                },
                {
                    breakpoint: "sm",
                    src: "https://images.uzum.uz/clbmg5t6sfhgee0m5520/main_page_banner.jpg",
                },
            ],
            imgUrl: "https://images.uzum.uz/clbmfp5ennt861iq308g/main_page_banner.jpg",
            status: "ACTIVE",
        },
    ];

    const games = [
        {
            id: 1,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 2,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 3,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 4,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 5,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 6,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 7,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 8,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 9,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        {
            id: 10,
            name: "PUBG Mobile Unknown Cash Top Up",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
        },
        // {
        //     id: 11,
        //     name: "PUBG Mobile Unknown Cash Top Up",
        //     description: "",
        //     bannerImgUrl: "",
        //     imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
        //     slug: "",
        // },
        // {
        //     id: 12,
        //     name: "PUBG Mobile Unknown Cash Top Up",
        //     description: "",
        //     bannerImgUrl: "",
        //     imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
        //     slug: "",
        // },
    ];

    return (
        <main style={{ marginBottom: 54 }}>
            <MainSlider banners={banners} />

            <Section title="All games">
                <GamesList games={games} />

                <Button variant="fetch-more">
                    Yana ko&lsquo;rish {FETCH_AMOUNT}
                </Button>
            </Section>
        </main>
    );
}

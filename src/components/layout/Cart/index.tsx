import "./styles.scss";

import { Icon } from "@/components/ui";
import { formatCurrency } from "@/utils";
import { CartGamesList } from "@/components/list";

export function Cart() {
    // mock-data
    const total = 33;
    const games = [
        {
            id: 1,
            name: "PUBG Mobile Unknown Cash Top Up 10€",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
            price: 11,
            quantity: 1,
            products: [],
        },
        {
            id: 2,
            name: "PUBG Mobile Unknown Cash Top Up 10€",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
            price: 11,
            quantity: 1,
            products: [],
        },
        {
            id: 3,
            name: "PUBG Mobile Unknown Cash Top Up 10€",
            description: "",
            bannerImgUrl: "",
            imgUrl: "https://img.redbull.com/images/c_crop,x_502,y_0,h_1080,w_864/c_fill,w_450,h_600/q_auto:low,f_auto/redbullcom/2017/08/22/c54ac74a-74b5-43b5-9352-5041fdc50766/pubg-title.jpg.jpg",
            slug: "",
            price: 11,
            quantity: 1,
            products: [],
        },
    ];

    return (
        <div className="cart">
            <div className="cart__header">
                <h4 className="cart__header--total">
                    Total: {formatCurrency(total)}
                </h4>
                <button className="cart__header--close">Close</button>
                <span className="cart__header--icon">
                    <Icon.cart />
                </span>
            </div>

            <div className="cart__content">
                <h1 className="cart__title">My Cart</h1>
                <CartGamesList games={games} />
            </div>

            <div className="cart__footer">
                <button className="cart__btn checkout">Go to Payment</button>
                <button className="cart__btn continue">
                    Continue Shopping
                </button>
            </div>
        </div>
    );
}

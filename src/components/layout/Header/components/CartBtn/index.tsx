import { Icon } from "@/components/ui";

import "./styles.scss";

export default function CartBtn() {
    return (
        <button className="cart-btn">
            <Icon.cartHeader />
        </button>
    );
}

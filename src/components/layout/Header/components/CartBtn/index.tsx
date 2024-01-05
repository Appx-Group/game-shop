import { Icon } from "@/components/ui";
import { CartBtnProps } from "./types";

import "./styles.scss";

export default function CartBtn({ onClick }: CartBtnProps) {
    return (
        <button className="cart-btn" onClick={onClick}>
            <Icon.cartHeader />
        </button>
    );
}

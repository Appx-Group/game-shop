"use client";
import "./styles.scss";

import clsx from "clsx";
import { Icon } from "@/components/ui";
import { formatCurrency } from "@/utils";
import { useCartContext } from "@/context";
import { CartGamesList } from "@/components/list";

export function Cart() {
    const {
        isOpen,
        methods: { closeCart },
    } = useCartContext();
    // mock-data
    const total = 33;
    const games: any[] = [];

    return (
        <div
            className={clsx("cart-bg-dropdown", isOpen && "open")}
            onClick={closeCart}
        >
            <div className="cart" onClick={(e) => e.stopPropagation()}>
                <div className="cart__header">
                    <h4 className="cart__header--total">
                        Total: {formatCurrency(total)}
                    </h4>
                    <button className="cart__header--close" onClick={closeCart}>
                        Close
                    </button>
                    <span className="cart__header--icon">
                        <Icon.cart />
                    </span>
                </div>

                {games.length === 0 ? (
                    <div className="cart__empty">
                        <Icon.emptyCart />
                        <p>Your cart is empty</p>
                    </div>
                ) : (
                    <>
                        <div className="cart__content">
                            <h1 className="cart__title">My Cart</h1>
                            <CartGamesList games={games} />
                        </div>

                        <div className="cart__footer">
                            <button className="cart__btn checkout">
                                Go to Payment
                            </button>
                            <button className="cart__btn continue">
                                Continue Shopping
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

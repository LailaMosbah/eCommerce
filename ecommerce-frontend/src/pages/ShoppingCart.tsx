import useCart from "../hooks/useCart";
import { CartItemList, CartSubtotalPrice } from "../components/eCommerce/index";
import { Loading, LottiesHandler } from "@components/feedback";
import styles from "./styles/shoppingCart.module.css";

export default function ShoppingCart() {
    const {
        loading, error, products, changeQuantityHandler,
        removeCartItemHandler, userAccessToken, placeOrderStatus,
    } = useCart();

    return (
        <div className={styles.shoppingCart}>
            <header className={styles.shoppingCart__header}>
                <h1 className={styles.shoppingCart__title}>Shopping Cart</h1>
            </header>

            <Loading status={loading} error={error} type="cart">
                {products.length > 0 ? (
                    <>
                        <aside className={styles.shoppingCart__summary}>
                            <CartSubtotalPrice
                                userAccessToken={userAccessToken}
                                products={products}
                            />
                        </aside>
                        <div className={styles.shoppingCart__content}>

                            <div className={styles.shoppingCart__items}>
                                <CartItemList
                                    products={products}
                                    changeQuantityHandler={changeQuantityHandler}
                                    removeCartItemHandler={removeCartItemHandler}
                                />
                            </div>

                        </div>
                    </>

                ) : placeOrderStatus === "succeeded" ? (
                    <div className={styles.shoppingCart__emptyState}>
                        <LottiesHandler type="sucess" message="Your order has been placed successfully." />
                    </div>
                ) : (
                    <div className={styles.shoppingCart__emptyState}>
                        <LottiesHandler type="empty" message="Your shopping cart is empty." />
                    </div>
                )}
            </Loading>
        </div>
    );
}
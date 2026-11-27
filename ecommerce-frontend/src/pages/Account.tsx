import { useAppSelector } from "@app/hooks";
import useOrders from "@hooks/useOrders"

import styles from "./styles/accunt.module.css"

const Account = () => {
    const accountInfo = useAppSelector((state) => state.auth.user);
    const { orderList } = useOrders()

    return (
        <div className={styles.account}>
            <h1 className={styles.account__title}>Account Info</h1>
            <ul className={styles.account__list}>
                <li className={styles.account__item}>
                    <span className={styles.account__label}>First Name</span>
                    <span className={styles.account__value}>{accountInfo?.firstName}</span>
                </li>
                <li className={styles.account__item}>
                    <span className={styles.account__label}>Last Name</span>
                    <span className={styles.account__value}>{accountInfo?.lastName}</span>
                </li>
                <li className={styles.account__item}>
                    <span className={styles.account__label}>Email</span>
                    <span className={styles.account__value}>{accountInfo?.email}</span>
                </li>
                <li className={`${styles.account__item} ${styles["account__item--highlight"]}`}>
                    <span className={styles.account__label}>Number of placing orders</span>
                    <span className={styles.account__value}>{orderList.length}</span>
                </li>
            </ul>
        </div>
    );

};

export default Account;
// Lotties
import { Lottie } from "lottie-react";

import notFound from "@assets/lotties/notFound.json";
import empty from "@assets/lotties/empty.json";
import loading from "@assets/lotties/loading.json";
import error from "@assets/lotties/error.json";
import sucess from "@assets/lotties/success.json";

import styles from "./styles.module.css";

const lottieFilesMap = {
    notFound,
    empty,
    loading,
    error,
    sucess,
};

type LottiesHandlerProps = {
    type: keyof typeof lottieFilesMap;
    message?: string;
};

function LottiesHandler({ type, message }: LottiesHandlerProps) {
    const lottieFile = lottieFilesMap[type];

    return (
        <div
            className={`${styles.lottiesHandler} ${styles[`lottiesHandler--${type}`]}`}
        >
            <Lottie
                src={lottieFile}
                loop={true}
                autoplay
                className={styles.lottiesHandler__lottie}
            />
            {message && (
                <p className={styles.lottiesHandler__message}>{message}</p>
            )}
        </div>
    );
}

export default LottiesHandler;
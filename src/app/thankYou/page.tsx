"use client";
import styles from "./thankYou.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { JSX } from "react";
export default function ThankYou(): JSX.Element {
  const router = useRouter();

  const handleSubmit = ():void => {
    // router.push("/");
    window.location.assign("/"); // to reset the whole app state
  };
  return (
    <section className={styles.thankYouSection}>
      <Image
        src="/images/icon-complete.svg"
        alt="checkmark Icon"
        width={64}
        height={64}
        className={styles.checkmarkIcon}
      />
      <h1 className={styles.thankYouHeading}>Thank You!</h1>
      <p className={styles.thankYouMessage}>We've added your card details</p>
      <button className={styles.continueButton} onClick={handleSubmit}>
        Continue
      </button>
    </section>
  );
}

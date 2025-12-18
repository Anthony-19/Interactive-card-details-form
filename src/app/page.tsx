"use client";
// import Image from "next/image";
import styles from "./page.module.css";
// import Link from "next/link";
import { useContext, useState } from "react";
import { FormContext } from "./layout";
import { useRouter } from "next/navigation";
import { FormContextType, FormDataProps } from "./layout";
import type { JSX } from "react";


export type FormDataErrorProps = {
   cardholderName?: string,
    cardNumber?: string,
    expMonth?: string,
    expYear?: string,
    cvc?: string,
}
export default function Home(): JSX.Element | null {
  const context = useContext<FormContextType | null>(FormContext);
  const router = useRouter();
  const [errors, setErrors] = useState<FormDataErrorProps>({
    cardholderName: "",
    cardNumber: "",
    expMonth: "",
    expYear: "",
    cvc: "",
  });

  if (!context) {
    return null;
  }

  const { formData, setFormData } = context;
 

  const handleError = (): boolean => {
    const newErrors: FormDataErrorProps = {
      cardholderName: "",
      cardNumber: "",
      expMonth: "",
      expYear: "",
      cvc: "",
    };

    let isValid = true;
    if (!formData.cardholderName.trim()) {
      isValid = false;
      newErrors.cardholderName = "Cant be blank";
    } else if (!/^[A-Za-z\s]+$/.test(formData.cardholderName.trim())) {
      isValid = false;
      newErrors.cardholderName = "Wrong format, letters only";
    }

    
    if (!formData.cardNumber.trim()) {
      isValid = false;
      newErrors.cardNumber = "Cant be blank";
    } else if (!/\D/.test(formData.cardNumber.trim())) {
      isValid = false;
      newErrors.cardNumber = "Wrong format, numbers only";
    }

    const monthNum: number = Number(formData.expMonth.trim());
     const yearNum: number = Number(formData.expYear.trim());
    if (!formData.expMonth.trim()) {
      isValid = false;
      newErrors.expMonth = "Cant be blank";
    } else if (isNaN(monthNum)) {
      isValid = false;
      newErrors.expMonth = "Wrong format, numbers only";
    } else if (
      Number(formData.expMonth) < 0 ||
      Number(formData.expMonth) > 12
    ) {
      isValid = false;
      newErrors.expMonth = "Invalid month";
    }

    if (!formData.expYear.trim()) {
      isValid = false;
      newErrors.expYear = "Cant be blank";
    } else if (isNaN(yearNum)) {
      isValid = false;
      newErrors.expYear = "Wrong format, numbers only";
    }

     const cvcNum: number = Number(formData.cvc.trim());
    if (!formData.cvc.trim()) {
      isValid = false;
      newErrors.cvc = "Cant be blank";
    } else if (isNaN(cvcNum)) {
      isValid = false;
      newErrors.cvc = "Wrong format, numbers only";
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name } = e.target;
    let { value } = e.target;
    if (name === "cardNumber") {
      const formattedValue = value
        .replace(/\D/g, "")
        .replace(/(.{4})/g, "$1 ")
        .trim();
      value = formattedValue;
    }
    setFormData((prevData: FormDataProps) => ({
      ...prevData,
      [name as keyof FormDataProps]: value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name as keyof FormDataErrorProps]: "",
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!handleError()) return;
    router.push("/thankYou");

    e.currentTarget.reset(); // HTML reset
    setFormData({
      cardholderName: "",
      cardNumber: "",
      expMonth: "",
      expYear: "",
      cvc: "",
    });
  };

  return (
    <div className={styles.page}>
      <form action="" className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.cardNameContainer}>
          <label htmlFor="cardholder-name">CARDHOLDER NAME</label>
          <input
            type="text"
            id="cardholder-name"
            placeholder="e.g. Jane Appleseed"
            value={formData.cardholderName}
            name="cardholderName"
            onChange={handleChange}
          />
          {errors.cardholderName && (
            <span className={styles.error}>{errors.cardholderName}</span>
          )}
        </div>
        <div className={styles.cardNumContainer}>
          <label htmlFor="card-number">CARD NUMBER</label>
          <input
            type="text"
            id="card-number"
            placeholder="e.g. 1234 5678 9123 0000"
            value={formData.cardNumber}
            name="cardNumber"
            maxLength={19}
            onChange={handleChange}
          />
          {errors.cardNumber && (
            <span className={styles.error}>{errors.cardNumber}</span>
          )}
        </div>
        <div className={styles.cardDetailsContainer}>
          <section className={styles.expDateContainer}>
            <label htmlFor="exp-date">EXP. DATE (MM/YY)</label>
            <div className={styles.expDateInputsContainer}>
              <div>
                <input
                  type="text"
                  placeholder="MM"
                  value={formData.expMonth}
                  name="expMonth"
                  onChange={handleChange}
                  maxLength={2}
                />
                {errors.expMonth && (
                  <div className={styles.error} id={styles.exp}>
                    {errors.expMonth}
                  </div>
                )}
              </div>
              <div>
                <input
                  type="text"
                  placeholder="YY"
                  value={formData.expYear}
                  name="expYear"
                  onChange={handleChange}
                  maxLength={2}
                />
                {errors.expYear && (
                  <div className={styles.error} id={styles.exp}>
                    {errors.expYear}
                  </div>
                )}
              </div>
            </div>
          </section>
          <section className={styles.cvcContainer}>
            <label htmlFor="cvc">CVC</label>
            <input
              type="text"
              id="cvc"
              placeholder="e.g. 123"
              value={formData.cvc}
              name="cvc"
              onChange={handleChange}
              maxLength={3}
            />
            {errors.cvc && <span className={styles.error}>{errors.cvc}</span>}
          </section>
        </div>
        <button className={styles.confirmButton}>Confirm</button>
        {/* <Link href="/thankYou">Thank You</Link> */}
      </form>
    </div>
  );
}

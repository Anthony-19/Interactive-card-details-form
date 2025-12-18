"use client";
import { metadata } from "./metadata";
import { Space_Grotesk } from "next/font/google";
import { useState, createContext } from "react";
import Image from "next/image";
import "./globals.css";
import type { Dispatch, SetStateAction } from "react";

export type FormDataProps = {
   cardholderName: string,
    cardNumber: string,
    expMonth: string,
    expYear: string,
    cvc: string,
}

 export type FormContextType = {
  formData: FormDataProps
  setFormData: Dispatch<SetStateAction<FormDataProps>>
}

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-space-grotesk",
  display: "swap",
});


metadata;
export const FormContext = createContext<FormContextType | null>(null);
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [formData, setFormData] = useState<FormDataProps>({
    cardholderName: "",
    cardNumber: "",
    expMonth: "",
    expYear: "",
    cvc: "",
  });

  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable}`}>
        <FormContext.Provider value={{ formData, setFormData }}>
          <div className="container">
            <section className="main">
              <section className="grid1"></section>
              <section className="grid2">{children}</section>

              <section className="card-component">
                <div className="card-front">
                  <section className="card-logo-container">
                    <Image
                      src="/images/card-logo.svg"
                      alt="Card Logo"
                      width={70}
                      height={40}
                      className="card-logo-front"
                    />
                    <h3 className="card-number">
                      {formData.cardNumber || "0000 0000 0000 0000"}
                    </h3>

                    <div>
                      <div className="card-expiry-information">
                        <p className="card-holder-name">
                          {formData.cardholderName || "JANE APPLESEED"}
                        </p>
                        <p className="card-expiry-date">
                          <span>{formData.expMonth || "00"}</span>/
                          <span>{formData.expYear || "00"}</span>
                        </p>
                      </div>
                    </div>
                  </section>
                </div>

                <div className="card-back">
                  <div className="card-cvc-container">
                    <div className="card-cvc">{formData.cvc || "000"}</div>
                  </div>
                </div>
              </section>
            </section>
          </div>
        </FormContext.Provider>
      </body>
    </html>
  );
}

import React from "react";
import styles from "./Contact.module.css";
import Button from "../Button/Button";
import { LuMessageCircleDashed } from "react-icons/lu";
import { IoCall } from "react-icons/io5";
import { MdMarkEmailRead } from "react-icons/md";

export default function ContactForm() {
  return (
    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_btn}>
          <Button
            text="VIA SUPPORT CHAT"
            icon={<LuMessageCircleDashed fontSize="24px" />}
          />
          <Button text="VIA CALL" icon={<IoCall fontSize="24px" />} />
        </div>
        <Button
          isOutline={true}
          text="VIA EMAIL FORM"
          icon={<MdMarkEmailRead fontSize="24px" />}
        />

        <form>
          <div className={styles.form_control}>
            <lable htmlFor="name">Name</lable>
            <input type="text" name="name" />
          </div>
        </form>
      </div>

      <div className={styles.contact_image}></div>
    </section>
  );
}

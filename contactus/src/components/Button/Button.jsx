import React from "react";
import styles from "./Button.module.css";

export default function Button(props) {
  const {isOutline, text, icon} = props;

  return (
    <button className={isOutline ? styles.outline_btn : styles.primary_btn}>
      {props.icon}
      {props.text}
    </button>
  );
}

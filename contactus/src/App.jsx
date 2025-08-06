import React from "react";
import Navigation from "./components/Navigation/Navigation";
import "./App.css";
import ContactHeader from "./components/Contactheader/ContactHeader";
import ContactForm from "./components/ContactForm/ContactForm";

export default function App() {
  return (
    <div>
      <Navigation />
      <ContactHeader />
      <ContactForm />
    </div>
  );
}

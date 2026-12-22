"use client";
import ContactCard from "@/components/ContactCard/ContactCard";
import { FieldValues, useForm } from "react-hook-form";
import { FaLinkedin, FaEnvelope, FaGithub } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import styles from "./contact.module.scss";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "@/components/Footer/Footer";
import Reveal from "@/components/Reveal/Reveal";

export default function Contactpage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const notify = () => {
    toast.success("Message successfully sent", {});
  };

  const contactInfo = [
    {
      cardName: "LinkedIn",
      cardText: "El-Pachris Obeng",
      cardIcon: <FaLinkedin className={styles.CardIcon} />,
      cardLink: "https://www.linkedin.com/in/elpachris/",
    },
    {
      cardName: "Email",
      cardText: "obengelpachris@gmail.com",
      cardIcon: <FaEnvelope className={styles.CardIcon} />,
      cardLink: "mailto:obengelpachris@gmail.com",
    },
    {
      cardName: "Github",
      cardText: "@elpah",
      cardIcon: <FaGithub className={styles.CardIcon} />,
      cardLink: "https://github.com/elpah",
    },
  ];

  async function onSubmit(data: FieldValues) {
    try {
      await emailjs
        .send("service_hu5emdb", "template_cgezxxo", data, "uZUcPqeRan5awHad7")
        .then(() => {
          reset();
          notify();
        });
    } catch (error) {
      console.error("Submission failed:", error);
    }
  }

  return (
    <>
      <section className={styles.main} id="contact">
        <Reveal as="h2" className={styles.section_heading}>
          Contact
        </Reveal>

        <div className={styles.container}>
          <Reveal className={styles.contact_info_container} delay={70}>
            <h2 className={styles.contact_info_header}>Contact Information</h2>
            <p className={styles.contact_info_paragraph}>
              Open to full-time roles and freelance projects. Send me a message
              or reach me on LinkedIn.
            </p>
            <span className={styles.bar}></span>
            <div className={styles.contact_card_container}>
              {contactInfo.map((contact, index) => (
                <ContactCard
                  key={index}
                  cardName={contact.cardName}
                  cardtext={contact.cardText}
                  cardLink={contact.cardLink}
                >
                  {contact.cardIcon}
                </ContactCard>
              ))}
            </div>
          </Reveal>

          <Reveal className={styles.contact_form_container} delay={70}>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.inputContainer}>
                <label className={styles.label} htmlFor="name">
                  Name
                </label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Your Name"
                  {...register("name", {
                    required: true,
                  })}
                />
                {errors.name?.type === "required" && (
                  <p className={styles.error}>The name field is required</p>
                )}
              </div>
              <div className={styles.inputContainer}>
                <label className={styles.label} htmlFor="email">
                  Email
                </label>
                <input
                  {...register("email", {
                    required: true,
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "invalid format",
                    },
                  })}
                  className={styles.input}
                  type="text"
                  placeholder="youremail@email.com"
                />
                {errors.email?.type === "required" && (
                  <p className={styles.error}>The email field is required</p>
                )}
                {errors.email?.type === "pattern" && (
                  <p className={styles.error}>Invalid email format</p>
                )}
              </div>
              <div className={styles.inputContainer}>
                <label className={styles.label} htmlFor="subject">
                  Subject
                </label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Please enter a subject "
                  {...register("subject")}
                />
              </div>
              <div className={styles.inputContainer}>
                <label className={styles.label} htmlFor="message">
                  Message
                </label>
                <textarea
                  className={styles.text_area}
                  placeholder="Please enter a message"
                  {...register("message", {
                    required: true,
                    minLength: 5,
                  })}
                />
                {errors.message?.type === "required" && (
                  <p className={styles.error}>The message field is required</p>
                )}
                {errors.message?.type === "minLength" && (
                  <p className={styles.error}>
                    Minimum lenght should be 5 characters
                  </p>
                )}
              </div>
              <button
                className={styles.button}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </form>
          </Reveal>
        </div>

        <ToastContainer
          position="bottom-right"
          autoClose={1000}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable={false}
          theme="colored"
          toastStyle={{
            fontSize: "14px",
          }}
        />
      </section>
      <Footer />
    </>
  );
}

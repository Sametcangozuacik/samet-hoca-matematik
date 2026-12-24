import React from "react";
import styles from "../corecompetencyPage/corecompetencyPage.module.scss";

export default function TopicList({ id, title, topics }) {
  return (
    <section id={id}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.container}>
        {topics.map((topic) => (
          <p key={topic}>{topic}</p>
        ))}
      </div>
    </section>
  );
}

import React from "react";
import styles from "./topicList.module.scss";

export default function TopicList({ id, title, topics, open = false }) {
  return (
    <details id={id} className={styles.topicList} open={open}>
      <summary>
        <h3>{title}</h3>
        <span>{topics.length} konu</span>
      </summary>
      <ul>
        {topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </details>
  );
}

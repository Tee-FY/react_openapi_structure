import React from "react";
import { MainLayout } from "../../components/Layout/MainLayout";
import styles from "./Dashboard.module.scss";

export const Dashboard: React.FC = () => {
  return (
    <MainLayout>
      <div className={styles.dashboard}>
        <h1 className={styles.title}>Welcome to Sales Call Dashboard</h1>
        <div className={styles.content}>
          <p>Select a menu item to get started. </p>
        </div>
      </div>
    </MainLayout>
  );
};

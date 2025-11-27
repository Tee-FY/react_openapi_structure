import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useArea } from "../../hooks/useArea";
import { MainLayout } from "../../components/Layout/MainLayout";
import { AreaRequest } from "../../api/models";
import styles from "./Area.module.scss";

export const AreaForm: React.FC = () => {
  const [formData, setFormData] = useState<AreaRequest>({
    state: "",
  });
  const { createArea, loading } = useArea();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.state?.trim()) {
      return;
    }

    try {
      await createArea(formData);
      navigate("/areas");
    } catch (error) {
      console.error("Error creating area:", error);
    }
  };

  const handleCancel = () => {
    navigate("/areas");
  };

  return (
    <MainLayout>
      <div className={styles.container}>
        <div className={styles.formCard}>
          <h1 className={styles.title}>Create New Area</h1>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="state" className={styles.label}>
                State Name *
              </label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.state || ""}
                onChange={handleChange}
                className={styles.input}
                placeholder="Enter state name"
                disabled={loading}
                required
              />
            </div>

            <div className={styles.formActions}>
              <button
                type="button"
                onClick={handleCancel}
                className={styles.cancelButton}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Area"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
};

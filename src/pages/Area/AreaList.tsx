import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useArea } from "../../hooks/useArea";
import { MainLayout } from "../../components/Layout/MainLayout";
import { Loading } from "../../components/Loading/Loading";
import { AreaResponse, AreaRequest } from "../../api/models";
import styles from "./Area.module.scss";

export const AreaList: React.FC = () => {
  const { areas, loading, fetchAreas, updateArea, deleteArea } = useArea();
  const [editingArea, setEditingArea] = useState<AreaResponse | null>(null);
  const [editState, setEditState] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAreas();
  }, [fetchAreas]);

  const handleEdit = (area: AreaResponse) => {
    setEditingArea(area);
    setEditState(area.state || "");
  };

  const handleCancelEdit = () => {
    setEditingArea(null);
    setEditState("");
  };

  const handleSaveEdit = async () => {
    if (!editingArea || !editingArea.id) return;

    try {
      const updateData: AreaRequest = { state: editState };
      await updateArea(editingArea.id, updateData);
      setEditingArea(null);
      setEditState("");
    } catch (error) {
      console.error("Error updating area:", error);
    }
  };

  const handleDelete = async (id: number | undefined) => {
    if (!id) return;
    await deleteArea(id);
  };

  if (loading && areas.length === 0) {
    return (
      <MainLayout>
        <Loading />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Area Management</h1>
          <button
            onClick={() => navigate("/areas/create")}
            className={styles.createBtn}
          >
            + Create New Area
          </button>
        </div>

        {areas.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No areas found. Create your first area! </p>
          </div>
        ) : (
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>State</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {areas.map((area) => (
                  <tr key={area.id}>
                    <td>{area.id}</td>
                    <td>
                      {editingArea?.id === area.id ? (
                        <input
                          type="text"
                          value={editState}
                          onChange={(e) => setEditState(e.target.value)}
                          className={styles.editInput}
                        />
                      ) : (
                        area.state
                      )}
                    </td>
                    <td>
                      <div className={styles.actions}>
                        {editingArea?.id === area.id ? (
                          <>
                            <button
                              onClick={handleSaveEdit}
                              className={styles.saveBtn}
                            >
                              Save
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className={styles.cancelBtn}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEdit(area)}
                              className={styles.editBtn}
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(area.id)}
                              className={styles.deleteBtn}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

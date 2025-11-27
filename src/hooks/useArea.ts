import { useState, useCallback } from "react";
import { AreaApi } from "../api/apis/AreaApi";
import { AreaRequest, AreaResponse } from "../api/models";
import { apiConfiguration } from "../config/apiConfigurations";
import { alerts } from "../utils/alertUtils"; 

export const useArea = () => {
  const [areas, setAreas] = useState<AreaResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Create AreaApi instance with configuration
  const areaApi = new AreaApi(apiConfiguration);

  // Fetch all areas
  const fetchAreas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await areaApi.getAllArea();
      setAreas(response);
      return response;
    } catch (err: any) {
      const errorMsg = err.message || "Failed to fetch areas";
      setError(errorMsg);
      console.error("Fetch areas error:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get single area
  const getArea = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await areaApi.getArea({ id });
      return response;
    } catch (err: any) {
      const errorMsg = err.message || "Failed to fetch area";
      setError(errorMsg);
      console.error("Get area error:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create area
  const createArea = useCallback(
    async (data: AreaRequest) => {
      setLoading(true);
      setError(null);
      try {
        const response = await areaApi.createArea({
          areaRequest: data,
        });

        // Check if API returned error in response body
        if (response.errorMessage) {
          throw new Error(response.errorMessage);
        }
        await alerts.createSuccess("Area");

        await fetchAreas(); // Refresh the list
        return response;
      } catch (err: any) {
        const errorMsg = err.message || "Failed to create area";
        setError(errorMsg);
        console.error("Create area error:", err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAreas]
  );

  // Update area
  const updateArea = useCallback(
    async (id: number, data: AreaRequest) => {
      setLoading(true);
      setError(null);
      try {
        const response = await areaApi.patchArea({
          id,
          areaRequest: data,
        });

        if (response.errorMessage) {
          throw new Error(response.errorMessage);
        }
        await alerts.updateSuccess("Area");

        await fetchAreas(); // Refresh the list
        return response;
      } catch (err: any) {
        const errorMsg = err.message || "Failed to update area";
        setError(errorMsg);
        console.error("Update area error:", err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAreas]
  );

  // Delete area
  const deleteArea = useCallback(
    async (id: number) => {
      const confirmed = await alerts.deleteConfirm("area");

      if (!confirmed) {
        return; // User cancelled
      }

      setLoading(true);
      setError(null);
      try {
        await areaApi.deleteArea({ id });

        await alerts.deleteSuccess("Area");

        await fetchAreas(); // Refresh the list
      } catch (err: any) {
        const errorMsg = err.message || "Failed to delete area";
        setError(errorMsg);
        console.error("Delete area error:", err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAreas]
  );

  return {
    areas,
    loading,
    error,
    fetchAreas,
    getArea,
    createArea,
    updateArea,
    deleteArea,
  };
};

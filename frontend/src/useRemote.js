import { useEffect, useState } from "react";
import { DEFAULT_SITE_SETTINGS, fetchSiteSettings, publicList } from "./api";

export function useRemoteState(key) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    publicList(key)
      .then(rows => {
        if (!live) return;
        setData(Array.isArray(rows) ? rows : []);
        setError("");
      })
      .catch(err => {
        console.warn(`API ${key}:`, err.message);
        if (!live) return;
        setData([]);
        setError(err.message || "Failed to load data.");
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [key]);

  return { data, loading, error };
}

export function useRemote(key) {
  return useRemoteState(key).data;
}

export function useSiteSettings() {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    fetchSiteSettings()
      .then(data => {
        if (!live) return;
        setSettings(data);
        setError("");
      })
      .catch(err => {
        console.warn("API settings:", err.message);
        if (!live) return;
        setError(err.message || "Failed to load site settings.");
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, []);

  return { settings, loading, error };
}

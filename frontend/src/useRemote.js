import { useEffect, useState } from "react";
import { publicList } from "./api";
export function useRemote(key) {
  const [data, setData] = useState([]);
  useEffect(() => { let live = true; publicList(key).then(rows => { if (live) setData(Array.isArray(rows) ? rows : []); }).catch(error => { console.warn(`API ${key}:`, error.message); if (live) setData([]); }); return () => { live = false; }; }, [key]);
  return data;
}

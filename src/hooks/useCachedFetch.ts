import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useCachedFetch<T>(key: string, fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const cached = await AsyncStorage.getItem(key);
        if (cached) {
          setData(JSON.parse(cached) as T);
        }
        const fresh = await fetcher();
        if (!mounted) return;
        setData(fresh);
        await AsyncStorage.setItem(key, JSON.stringify(fresh));
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [key]);

  return { data, loading, error };
}

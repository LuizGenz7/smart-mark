import { useEffect, useState } from "react";
import * as Application from "expo-application";
import Constants from 'expo-constants'

export default function useCheckUpdate() {
  const [update, setUpdate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const check = async () => {
      try {
        const currentVersion = Application.nativeApplicationVersion;
        
        const res = await fetch(
          `${Constants.expoConfig.extra.API_URL}/update?version=${currentVersion}`
        );

        const data = await res.json();
        setUpdate(data);
      } catch (e) {
      } finally {
        setLoading(false);
      }
    };

    check();
  }, []);

  return { update, load: loading };
}
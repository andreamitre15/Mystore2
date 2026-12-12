import { useEffect, useState } from "react";

export const useAsync = (task, key = "") => {
  const [state, setState] = useState({});

  useEffect(() => {
    let active = true;
    task(key || undefined)
      .then((data) => active && setState({ key, data }))
      .catch((error) => active && setState({ key, error }));
    return () => {
      active = false;
    };
  }, [task, key]);

  return state.key === key ? { ...state, loading: false } : { loading: true };
};

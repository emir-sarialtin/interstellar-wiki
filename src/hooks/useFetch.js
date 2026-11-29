import { useEffect, useState } from "react";

// Custom hook for loading data from the API.
// Every page needed the same loading / error / data states,
// so I moved that logic here instead of repeating it in each page.
//
// fetchFunction: a function from services/api.js that returns a Promise
// dependencies: when one of these changes (for example the id in the URL), the data is loaded again
function useFetch(fetchFunction, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isActive = true; // becomes false if the user leaves the page before the data arrives

    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchFunction();
        if (isActive) setData(result);
      } catch (err) {
        if (isActive) setError(err.message);
      } finally {
        if (isActive) setLoading(false);
      }
    }

    loadData();

    return () => {
      isActive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...dependencies, reloadCount]);

  // Used by the "Try again" button on the error message
  function retry() {
    setReloadCount(reloadCount + 1);
  }

  return { data, loading, error, retry };
}

export default useFetch;

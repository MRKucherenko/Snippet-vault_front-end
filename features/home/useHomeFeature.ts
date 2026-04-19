import { useState, useCallback } from "react";

export const useHomeFeature = () => {
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("");
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [refresh, setRefresh] = useState(0);
  const limit = 10;

  const handleSuccess = useCallback(() => {
    setRefresh((prev) => prev + 1);
  }, []);

  const handleType = useCallback((value: string) => {
    setType(value);
    setPage(1);
  }, []);

  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  return {
    search,
    tag,
    page,
    type,
    refresh,
    limit,
    handleSuccess,
    handleType,
    handleSearch,
    setPage,
  };
};
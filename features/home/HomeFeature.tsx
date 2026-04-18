"use client";
import { useState, useCallback } from "react";
import { AddSnippet } from "./AddSnippet/AddSnippet";
import { SnippetFilter } from "./AddSnippet/components/SnippetFilter/SnippetFilter";
import { SearchBar } from "./SearchBar/SearchBar";
import { SnippetList } from "./SnippetList/SnippetList";
import { Pagination } from "@/coman/components/Pagination/Pagination";

export const HomeFeatures = () => {
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;
  const [type, setType] = useState("");
  const [refresh, setRefresh] = useState(0);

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

  return (
    <main>
      <div className="flex items-center justify-between gap-4 p-4 border-b">
        <SearchBar value={search} onChange={handleSearch} />
        <SnippetFilter value={type} onChange={handleType} />
        <AddSnippet onSuccess={handleSuccess}/>
      </div>
      <SnippetList
        search={search}
        tag={tag}
        type={type}
        page={page}
        limit={limit}
        refresh={refresh}
      />
      <Pagination page={page} onPageChange={setPage} />
    </main>
  );
};

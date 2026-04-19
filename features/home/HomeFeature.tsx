"use client";
import { useState, useCallback } from "react";
import { AddSnippet } from "./AddSnippet/AddSnippet";
import { SnippetFilter } from "./SnippetFilter/SnippetFilter";
import { SearchBar } from "./SearchBar/SearchBar";
import { SnippetList } from "./SnippetList/SnippetList";
import { Pagination } from "@/coman/components/Pagination/Pagination";
import { useHomeFeature } from "./useHomeFeature";

export const HomeFeatures = () => {
  const {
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
  } = useHomeFeature();

  return (
    <main className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between gap-4 p-4 border-b">
        <SearchBar value={search} onChange={handleSearch} />
        <SnippetFilter value={type} onChange={handleType} />
        <AddSnippet onSuccess={handleSuccess} />
      </header>
      <section className="flex-1">
        <SnippetList
          search={search}
          tag={tag}
          type={type}
          page={page}
          limit={limit}
          refresh={refresh}
        />
      </section>
      <Pagination page={page} onPageChange={setPage} />
    </main>
  );
};

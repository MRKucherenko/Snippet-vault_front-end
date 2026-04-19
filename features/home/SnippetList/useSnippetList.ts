import { useEffect, useState } from "react";
import axios from "axios";
import { Snippet, SnippetListProps, SnippetResponse } from "@/coman/interface/interface";

export const useSnippetList = ({ search, tag, type, page, limit, refresh }: SnippetListProps) => {
  const [data, setData] = useState<Snippet[]>([]);

  useEffect(() => {
    const getSnippets = async () => {
      const { data } = await axios.get<SnippetResponse>(
        "https://snippet-vault-back-end.onrender.com/snippet",
        {
          params: {
            ...(search && { q: search }),
            ...(tag && { tag }),
            ...(type && { type }),
            page,
            limit,
          },
        }
      );
      setData(data.data);
    };
    getSnippets();
  }, [search, tag, page, type, limit, refresh]);

  return { data };
};
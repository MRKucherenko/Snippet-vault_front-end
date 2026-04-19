import Link from "next/link";
import { SnippetListProps } from "@/coman/interface/interface";
import { useSnippetList } from "./useSnippetList";

export const SnippetList = (props: SnippetListProps) => {
  const { data } = useSnippetList(props);

  return (
    <ul className="grid gap-4 mt-4">
      {data.map(({ _id, title, content, tags, type, createdAt }) => (
        <li key={_id}>
          <article className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
            <Link href={`/${_id}`} className="flex flex-col gap-2">
              <header>
                <h2 className="text-base font-semibold text-gray-900">
                  {title}
                </h2>
              </header>

              <p className="text-sm text-gray-600 line-clamp-2">{content}</p>

              <ul className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <li key={index}>
                    <span className="px-2 py-1 text-xs bg-gray-100 rounded-md">
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>

              <footer className="flex items-center justify-between mt-2 text-xs text-gray-400">
                <span>{type}</span>
                <time dateTime={createdAt}>
                  {createdAt && new Date(createdAt).toLocaleDateString("en-GB")}
                </time>
              </footer>
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
};

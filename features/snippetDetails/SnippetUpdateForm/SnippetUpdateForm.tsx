import axios from "axios";
import React, { ReactHTMLElement, useState } from "react";

export enum SnippetType {
  LINK = "link",
  NOTE = "note",
  COMMAND = "command",
}

export interface Snippet {
  id?: string;
  newTitle?: string;
  newContent?: string;
  newTags?: string[];
  newType?: SnippetType;
  NewCreatedAt?: string;
  updatedAt?: string;
  toggleModal: () => void;
}

export const SnippetUpdateForm = ({
  id,
  newTitle,
  newContent,
  newTags,
  newType,
  toggleModal,
}: Snippet) => {
  const [title, setTitle] = useState(newTitle);
  const [content, setContent] = useState(newContent);
  const [tags, setTags] = useState(newTags?.join(" "));
  const [type, setType] = useState(newType);

  const handelClick = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { value, name } = event.target;

    switch (name) {
      case "title":
        setTitle(value);
        return;

      case "content":
        setContent(value);
        return;

      case "tags":
        setTags(value);
        return;

      case "type":
        setType(value as SnippetType);
        return;

      default:
        return;
    }
  };

  const handelSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await axios.patch(`https://snippet-vault-back-end.onrender.com/snippet/${id}`, {
      title,
      content,
      type,
      tags: tags!.split(","),
    });
    toggleModal();
  };

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black";

  return (
    <form onSubmit={handelSubmit} className="flex flex-col gap-3 w-[300px]">
      <input
        className={inputStyle}
        type="text"
        value={title}
        name="title"
        placeholder="Title"
        onChange={handelClick}
      />

      <textarea
        className={inputStyle}
        value={content}
        name="content"
        placeholder="Content"
        rows={4}
        onChange={handelClick}
      />

      <input
        className={inputStyle}
        value={tags}
        type="text"
        name="tags"
        placeholder="Tags"
        onChange={handelClick}
      />

      <select
        className={inputStyle}
        name="type"
        value={type}
        onChange={handelClick}
      >
        <option value="" disabled>
          Select type
        </option>
        <option value="Link">Link</option>
        <option value="Note">Note</option>
        <option value="Command">Command</option>
      </select>

      <button
        type="submit"
        className="bg-black text-white rounded-lg py-2 text-sm hover:opacity-80 transition"
      >
        {" "}
        Save
      </button>
    </form>
  );
};

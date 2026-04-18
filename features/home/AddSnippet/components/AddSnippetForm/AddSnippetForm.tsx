import axios from "axios";
import React, { useState } from "react";
interface AddSnippetFormProps {
  onSuccess: () => void;
}

export const AddSnippetForm = ({ onSuccess }: AddSnippetFormProps) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [type, setType] = useState("");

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
        setType(value);
        return;

      default:
        return;
    }
  };

  const handelSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

      await axios.post("https://snippet-vault-back-end.onrender.com/snippet", {
      title,
      content,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      type: type.toLowerCase(),
    });

    onSuccess(); 
  };

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black";

  return (
    <form onSubmit={handelSubmit} className="flex flex-col gap-3 w-[300px]">
      <input
        className={inputStyle}
        type="text"
        name="title"
        value={title}
        placeholder="Title"
        onChange={handelClick}
      />

      <textarea
        className={inputStyle}
        name="content"
        value={content}
        placeholder="Content"
        rows={4}
        onChange={handelClick}
      />

      <input
        className={inputStyle}
        type="text"
        value={tags}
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
        Save
      </button>
    </form>
  );
};

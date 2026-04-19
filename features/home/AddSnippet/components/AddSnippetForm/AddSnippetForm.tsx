import { AddSnippetFormProps } from "@/coman/interface/interface";
import { useAddSnippetForm } from "./useAddSnippetForm";

export const AddSnippetForm = (props: AddSnippetFormProps) => {
  const { title, content, tags, type, handleChange, handleSubmit } =
    useAddSnippetForm(props);

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-[300px]">
      <input
        className={inputStyle}
        type="text"
        name="title"
        value={title}
        placeholder="Title"
        onChange={handleChange}
      />

      <textarea
        className={inputStyle}
        name="content"
        value={content}
        placeholder="Content"
        rows={4}
        onChange={handleChange}
      />

      <input
        className={inputStyle}
        type="text"
        value={tags}
        name="tags"
        placeholder="Tags"
        onChange={handleChange}
      />

      <select
        className={inputStyle}
        name="type"
        value={type}
        onChange={handleChange}
      >
        <option value="" disabled>
          Select type
        </option>
        <option value="link">Link</option>
        <option value="note">Note</option>
        <option value="command">Command</option>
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

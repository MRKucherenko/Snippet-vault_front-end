import { useState } from "react";
import axios from "axios";
import { SnippetForm, SnippetType } from "@/coman/interface/interface";

export const useSnippetUpdateForm = ({
  id,
  newTitle,
  newContent,
  newTags,
  newType,
  toggleModal,
}: SnippetForm) => {
  const [title, setTitle] = useState(newTitle);
  const [content, setContent] = useState(newContent);
  const [tags, setTags] = useState(newTags?.join(","));
  const [type, setType] = useState(newType);

  const handleChange = (
    event: React.ChangeEvent <HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    await axios.patch(
      `https://snippet-vault-back-end.onrender.com/snippet/${id}`,
      {
        title,
        content,
        type,
        tags: tags!.split(",").map((tag) => tag.trim()).filter(Boolean),
      },
    );

    toggleModal();
  };

  return { title, content, tags, type, handleChange, handleSubmit };
};
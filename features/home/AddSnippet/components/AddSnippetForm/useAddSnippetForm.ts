import axios from "axios";
import { useState } from "react";
import { AddSnippetFormProps } from "@/coman/interface/interface";

export const useAddSnippetForm = ({ onSuccess }: AddSnippetFormProps) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [type, setType] = useState("");

  const handleChange = (
    event: React.ChangeEvent <HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    await axios.post("https://snippet-vault-back-end.onrender.com/snippet", {
      title,
      content,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      type,
    });

    onSuccess();
  };

  return { title, content, tags, type, handleChange, handleSubmit };
};
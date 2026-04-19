import { useState } from "react";
import { AddSnippetFormProps } from "@/coman/interface/interface";

export const useAddSnippet = ({ onSuccess }: AddSnippetFormProps) => {
  const [isShowModal, setIsShowModal] = useState(false);

  const toggleModal = () => setIsShowModal((prev) => !prev);

  const handleSuccess = () => {
    toggleModal();
    onSuccess();
  };

  return { isShowModal, toggleModal, handleSuccess };
};

import { Modal } from "@/coman/components/Modal/Modal";
import { useState } from "react";
import { AddSnippetForm } from "./components/AddSnippetForm/AddSnippetForm";

interface AddSnippetProps {
  onSuccess: () => void;
}

export const AddSnippet = ({ onSuccess }: AddSnippetProps) => {
  const [isShowModal, setIsShowModal] = useState(false);

  const toggleModal = () => {
    setIsShowModal(!isShowModal);
  };

  const handleSuccess = () => {
    toggleModal();
    onSuccess();
  };

  return (
    <>
      <button type="button" onClick={toggleModal}>
        Add Snippet
      </button>
      {isShowModal && (
        <Modal closeModal={toggleModal}>
          <AddSnippetForm onSuccess={handleSuccess}/>
        </Modal>
      )}
    </>
  );
};

import { Modal } from "@/coman/components/Modal/Modal";
import { AddSnippetForm } from "./components/AddSnippetForm/AddSnippetForm";
import { AddSnippetFormProps } from "@/coman/interface/interface";
import { useAddSnippet } from "./useAddSnippet";

export const AddSnippet = (props: AddSnippetFormProps) => {
  const { isShowModal, toggleModal, handleSuccess } = useAddSnippet(props);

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

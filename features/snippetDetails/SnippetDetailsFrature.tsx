"use client";
import { Modal } from "@/coman/components/Modal/Modal";
import { SnippetUpdateForm } from "./SnippetUpdateForm/SnippetUpdateForm";
import { useSnippetDetailsFrature } from "./useSnippetDetailsFrature";

export const SnippetDetailsFeature = () => {
  const { data, isShowModal, toggleModal, handleDelete, handleBack } =
    useSnippetDetailsFrature();

  return (
    <>
      <article className="max-w-3xl mx-auto p-6 mt-6 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col gap-4">
        <header>
          <h1 className="text-xl font-semibold text-gray-900">{data?.title}</h1>
        </header>

        <section>
          <p className="text-sm text-gray-700 whitespace-pre-line">
            {data?.content}
          </p>
        </section>

        <section>
          <h2 className="sr-only">Tags</h2>
          <ul className="flex flex-wrap gap-2">
            {data?.tags?.map((tag, index) => (
              <li key={index}>
                <span className="px-2 py-1 text-xs bg-gray-100 rounded-md">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="text-xs text-gray-400 flex flex-col gap-1">
          <span>Type: {data?.type}</span>

          <time dateTime={data?.createdAt}>
            Created:{" "}
            {data?.createdAt &&
              new Date(data.createdAt).toLocaleString("en-GB")}
          </time>

          <time dateTime={data?.updatedAt}>
            Updated:{" "}
            {data?.updatedAt &&
              new Date(data.updatedAt).toLocaleString("en-GB")}
          </time>
        </footer>

        <section className="flex gap-2 pt-2">
          <button
            onClick={handleDelete}
            className="px-4 py-2 text-sm text-white bg-red-500 rounded-lg hover:bg-red-600 transition"
          >
            Delete
          </button>

          <button
            onClick={toggleModal}
            className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            Update
          </button>
        </section>
        <button
          onClick={handleBack}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition p-4"
        >
          ← Back
        </button>
      </article>

      {isShowModal && (
        <Modal closeModal={toggleModal}>
          <SnippetUpdateForm
            id={data?._id}
            newTitle={data?.title}
            newContent={data?.content}
            newTags={data?.tags}
            newType={data?.type}
            toggleModal={toggleModal}
          />
        </Modal>
      )}
    </>
  );
};

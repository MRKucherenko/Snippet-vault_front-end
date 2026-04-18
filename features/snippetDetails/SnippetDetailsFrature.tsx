"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Snippet } from "@/coman/interface/interface";
import { Modal } from "@/coman/components/Modal/Modal";
import { SnippetUpdateForm } from "./SnippetUpdateForm/SnippetUpdateForm";

export const SnippetDetailsFeature = () => {
  const { id } = useParams();
  const [data, setData] = useState<Snippet | null>(null);
  const [isShowModal, setIsShowModal] = useState(false);
  const [isUpdateData, setIsUpdateData] = useState(false);

  useEffect(() => {
    const getSnippetById = async () => {
      const { data } = await axios.get<Snippet>(
        `https://snippet-vault-back-end.onrender.com/snippet/${id}`,
      );
      setData(data);
    };
    getSnippetById();
  }, [isUpdateData, isShowModal]);

  const toggleUpdateData = () => {
    setIsUpdateData(!isUpdateData);
  };

  const handelDelete = async () => {
    await axios.delete(`https://snippet-vault-back-end.onrender.com/snippet/${id}`);
    toggleUpdateData();
  };

  const toggleModal = () => {
    setIsShowModal(!isShowModal);
  };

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
            {data?.tags?.map((tag) => (
              <li key={tag}>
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
            onClick={handelDelete}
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

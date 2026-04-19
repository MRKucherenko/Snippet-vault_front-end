'use client'
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Snippet } from "@/coman/interface/interface";

export const useSnippetDetailsFrature = () => {
  const { id } = useParams();
  const router = useRouter(); 
  const [data, setData] = useState<Snippet | null>(null);
  const [isShowModal, setIsShowModal] = useState(false);
  const [isUpdateData, setIsUpdateData] = useState(false);

  useEffect(() => {
    const getSnippetById = async () => {
      const { data } = await axios.get<Snippet>(`https://snippet-vault-back-end.onrender.com/snippet/${id}`);
      setData(data);
    };
    getSnippetById();
  }, [isUpdateData, isShowModal]);

  const toggleUpdateData = () => setIsUpdateData((prev) => !prev);

  const toggleModal = () => setIsShowModal((prev) => !prev);

  const handleDelete = async () => {
    await axios.delete(`https://snippet-vault-back-end.onrender.com/snippet/${id}`);
    toggleUpdateData();

    router.push("/");
  };

   const handleBack = () => router.push("/");

  return { data, isShowModal, toggleModal, handleDelete, handleBack };
};
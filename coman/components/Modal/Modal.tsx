import { MouseEvent, useEffect } from "react";

interface IProps {
  closeModal: () => void;
  children: React.ReactNode;
}

export const Modal = ({ children, closeModal }: IProps) => {
  const closeByClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  useEffect(() => {
    const closeByEsc = (event: Event) => {
      if (event instanceof KeyboardEvent && event.code === "Escape") {
        closeModal();
      }
      window.addEventListener("keydown", closeByEsc);
      document.body.style.overflow = "hidden";

      return () => {
        window.removeEventListener("keydown", closeByEsc);
        document.body.style.overflow = "";
      };
    };
  }, [closeModal]);

  return (
    <div
      onClick={closeByClick}
      className="fixed inset-0 bg-black/50 flex items-center justify-center"
    >
      <div className="bg-white text-black p-6 rounded-xl relative min-w-[300px]">
        <button
          type="button"
          onClick={closeModal}
          className="absolute top-2 right-2 text-sm opacity-60 hover:opacity-100"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
};

import React, { useState } from "react";
import { UploadCloud } from "lucide-react";

const DragDropUpload = ({ onUpload }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files);
    }
  };

  return (
    <form
      onDragEnter={handleDrag}
      onSubmit={(e) => e.preventDefault()}
      className={`relative border-2 border-dashed rounded-lg p-6 transition ${
        dragActive ? "border-blue-400 bg-blue-50" : "border-gray-300"
      }`}
    >
      <input
        type="file"
        id="upload-input"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
      <label
        htmlFor="upload-input"
        className="flex flex-col items-center justify-center text-gray-500 cursor-pointer"
      >
        <UploadCloud className="w-8 h-8 mb-2" />
        <span className="font-medium">Drag & Drop files here</span>
        <span className="text-sm">or click to browse</span>
      </label>

      {dragActive && (
        <div
          className="absolute inset-0 z-10"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        />
      )}
    </form>
  );
};

export default DragDropUpload;

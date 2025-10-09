import React, { useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addClaimFile, removeClaimFile } from "../Store/hackthon";

const AddClaim = ({ onClose }) => {
  const dispatch = useDispatch();
  const { newClaim } = useSelector((state) => state.HA); // Changed from state.claims to state.Hackthon

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    userName: newClaim.userName || "",
    dateOfClaim: newClaim.dateOfClaim || "",
    email: newClaim.email || "",
  });
  const fileInputRef = useRef(null);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle file selection
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
  };

  // Add selected files to claim
  const handleAddFiles = () => {
    if (selectedFiles.length === 0) {
      setErrors((prev) => ({
        ...prev,
        files: "Please select at least one file",
      }));
      return;
    }

    selectedFiles.forEach((file) => {
      const fileObject = {
        id: Date.now() + Math.random(),
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file),
        file: file,
      };

      dispatch(addClaimFile(fileObject));
    });

    setSelectedFiles([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setErrors((prev) => ({ ...prev, files: "" }));
  };

  // Remove file from claim
  const handleRemoveFile = (fileId) => {
    dispatch(removeClaimFile(fileId));
  };

  // Open file in new tab
  const handleViewFile = (fileUrl) => {
    window.open(fileUrl, "_blank");
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.userName.trim()) {
      newErrors.userName = "User name is required";
    }

    if (!formData.dateOfClaim) {
      newErrors.dateOfClaim = "Date of claim is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (newClaim.files.length === 0) {
      newErrors.files = "At least one file is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Combine form data with files and submit
      const claimData = {
        ...formData,
        files: newClaim.files,
        id: Date.now(), // Generate a temporary ID
        status: "Pending",
        submittedAt: new Date().toISOString(),
      };

      // Dispatch action to add claim to your claims array
      dispatch({
        type: "ADD_CLAIM_SUCCESS",
        payload: claimData,
      });

      alert("Claim submitted successfully!");

      // Reset form
      setFormData({
        userName: "",
        dateOfClaim: "",
        email: "",
      });

      // // Clear files from newClaim
      // dispatch({ type: "CLEAR_CLAIM_FILES" });

      // if (onClose) onClose();
    }
  };

  // Handle cancel
  const handleCancel = () => {
    // Reset form data
    setFormData({
      userName: "",
      dateOfClaim: "",
      email: "",
    });
    
    // // Clear files from newClaim
    // dispatch({ type: "CLEAR_CLAIM_FILES" });

    // if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-blue-600 text-white p-6 rounded-t-lg">
          <h2 className="text-2xl font-bold">Add New Claim</h2>
          <p className="text-blue-100 mt-1">
            Fill in the claim details and upload supporting documents
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* User Name */}
          <div>
            <label
              htmlFor="userName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              User Name *
            </label>
            <input
              type="text"
              id="userName"
              name="userName"
              value={formData.userName}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.userName ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter full name"
            />
            {errors.userName && (
              <p className="text-red-500 text-sm mt-1">{errors.userName}</p>
            )}
          </div>

          {/* Date of Claim */}
          <div>
            <label
              htmlFor="dateOfClaim"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Date of Claim *
            </label>
            <input
              type="date"
              id="dateOfClaim"
              name="dateOfClaim"
              value={formData.dateOfClaim}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.dateOfClaim ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.dateOfClaim && (
              <p className="text-red-500 text-sm mt-1">{errors.dateOfClaim}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter email address"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* File Upload Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Supporting Documents *
            </label>
            <p className="text-sm text-gray-500 mb-4">
              Upload PDF files or images (PNG, JPG, JPEG). You can select
              multiple files.
            </p>

            {/* File Selection Area */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4">
              <input
                type="file"
                ref={fileInputRef}
                multiple
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 py-2 rounded-lg font-medium inline-flex items-center gap-2 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                Select Files
              </label>

              {selectedFiles.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">
                    {selectedFiles.length} file(s) selected:
                  </p>
                  <ul className="text-sm text-gray-500 space-y-1">
                    {selectedFiles.map((file, index) => (
                      <li key={index}>
                        • {file.name} ({(file.size / 1024).toFixed(2)} KB)
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Add Files Button */}
            <button
              type="button"
              onClick={handleAddFiles}
              disabled={selectedFiles.length === 0}
              className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                selectedFiles.length === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add {selectedFiles.length > 0 ? `${selectedFiles.length} ` : ""}
                Files to Claim
              </div>
            </button>

            {errors.files && (
              <p className="text-red-500 text-sm mt-2">{errors.files}</p>
            )}
          </div>

          {/* Uploaded Files List */}
          {newClaim.files && newClaim.files.length > 0 && (
            <div className="border-t pt-4">
              <h3 className="text-lg font-medium text-gray-900 mb-3">
                Uploaded Files ({newClaim.files.length})
              </h3>
              <div className="space-y-2">
                {newClaim.files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0">
                        {file.type && file.type.includes("image") ? (
                          <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                            <svg
                              className="w-4 h-4 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                          </div>
                        ) : (
                          <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                            <svg
                              className="w-4 h-4 text-red-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024).toFixed(2)} KB •{" "}
                          {file.type
                            ? file.type.split("/")[1].toUpperCase()
                            : "FILE"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleViewFile(file.url)}
                        className="text-blue-600 hover:text-blue-800 p-1 transition-colors"
                        title="View file"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(file.id)}
                        className="text-red-600 hover:text-red-800 p-1 transition-colors"
                        title="Remove file"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex gap-3 pt-6 border-t">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Submit Claim
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddClaim;

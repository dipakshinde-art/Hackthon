import React, { useState } from "react";
import {
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Upload,
  Loader2,
} from "lucide-react";
import Header from "./NewUI/Header";

const NewUI = () => {
  const [selectedCase, setSelectedCase] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState("");
  const [uploadData, setUploadData] = useState({
    fnol: null,
    claimNumber: "",
    lossReport: null,
    photos: [],
  });

  const [cases, setCases] = useState([
    {
      id: 1,
      caseNo: "CAS-2025-001",
      claimNumber: "CLM-456789",
      riskScore: 85,
      decision: "Pending",
      documents: [
        "Policy_Document.pdf",
        "Claim_Form.pdf",
        "Medical_Report.pdf",
      ],
      rules: [
        {
          name: "Age Verification",
          status: "Pass",
          document: "Policy_Document.pdf",
        },
        {
          name: "Coverage Amount Check",
          status: "Pass",
          document: "Policy_Document.pdf",
        },
        {
          name: "Medical History Review",
          status: "Flagged",
          document: "Medical_Report.pdf",
        },
        {
          name: "Document Completeness",
          status: "Pass",
          document: "Claim_Form.pdf",
        },
      ],
    },
    {
      id: 2,
      caseNo: "CAS-2025-002",
      claimNumber: "CLM-456790",
      riskScore: 35,
      decision: "Approved",
      documents: ["Policy_Document.pdf", "Claim_Form.pdf"],
      rules: [
        {
          name: "Age Verification",
          status: "Pass",
          document: "Policy_Document.pdf",
        },
        {
          name: "Coverage Amount Check",
          status: "Pass",
          document: "Policy_Document.pdf",
        },
        {
          name: "Document Completeness",
          status: "Pass",
          document: "Claim_Form.pdf",
        },
      ],
    },
    {
      id: 3,
      caseNo: "CAS-2025-003",
      claimNumber: "CLM-456791",
      riskScore: 92,
      decision: "Rejected",
      documents: ["Policy_Document.pdf", "Claim_Form.pdf", "ID_Proof.pdf"],
      rules: [
        { name: "Age Verification", status: "Pass", document: "ID_Proof.pdf" },
        {
          name: "Coverage Amount Check",
          status: "Fail",
          document: "Policy_Document.pdf",
        },
        {
          name: "Fraud Detection",
          status: "Flagged",
          document: "Claim_Form.pdf",
        },
        {
          name: "Document Completeness",
          status: "Pass",
          document: "Claim_Form.pdf",
        },
      ],
    },
    {
      id: 4,
      caseNo: "CAS-2025-004",
      claimNumber: "CLM-456792",
      riskScore: 58,
      decision: "Pending",
      documents: ["Policy_Document.pdf", "Claim_Form.pdf", "Receipt.pdf"],
      rules: [
        {
          name: "Age Verification",
          status: "Pass",
          document: "Policy_Document.pdf",
        },
        {
          name: "Coverage Amount Check",
          status: "Pass",
          document: "Policy_Document.pdf",
        },
        {
          name: "Receipt Validation",
          status: "Flagged",
          document: "Receipt.pdf",
        },
      ],
    },
  ]);

  const handleFileUpload = (field, files) => {
    if (field === "photos") {
      setUploadData((prev) => ({ ...prev, photos: Array.from(files) }));
    } else {
      setUploadData((prev) => ({ ...prev, [field]: files[0] }));
    }
  };

  const processCase = async () => {
    if (
      !uploadData.fnol ||
      !uploadData.claimNumber ||
      !uploadData.lossReport ||
      uploadData.photos.length === 0
    ) {
      alert("Please fill all required fields");
      return;
    }

    setProcessing(true);

    const steps = [
      { name: "Creating Case...", duration: 1000 },
      { name: "Running OCR on documents...", duration: 2000 },
      { name: "AI Analysis in progress...", duration: 2500 },
      { name: "Applying business rules...", duration: 1500 },
      { name: "Saving to database...", duration: 1000 },
    ];

    for (const step of steps) {
      setProcessingStep(step.name);
      await new Promise((resolve) => setTimeout(resolve, step.duration));
    }

    const newCase = {
      id: cases.length + 1,
      caseNo: `CAS-2025-${String(cases.length + 1).padStart(3, "0")}`,
      claimNumber: uploadData.claimNumber,
      riskScore: Math.floor(Math.random() * 100),
      decision: "Pending",
      documents: [
        uploadData.fnol.name,
        uploadData.lossReport.name,
        ...uploadData.photos.map((p) => p.name),
      ],
      rules: [
        {
          name: "Document Completeness",
          status: "Pass",
          document: uploadData.fnol.name,
        },
        {
          name: "Claim Amount Validation",
          status: "Pass",
          document: uploadData.lossReport.name,
        },
        {
          name: "Photo Evidence Check",
          status: "Pass",
          document: uploadData.photos[0].name,
        },
        {
          name: "Fraud Detection",
          status: Math.random() > 0.5 ? "Pass" : "Flagged",
          document: uploadData.lossReport.name,
        },
      ],
    };

    setCases((prev) => [newCase, ...prev]);

    setProcessing(false);
    setProcessingStep("");
    setShowUploadModal(false);
    setUploadData({
      fnol: null,
      claimNumber: "",
      lossReport: null,
      photos: [],
    });

    alert("Case created successfully!");
  };

  const getRiskColor = (score) => {
    if (score >= 75) return "from-red-500 to-red-600";
    if (score >= 50) return "from-amber-500 to-orange-600";
    return "from-emerald-500 to-green-600";
  };

  const getRiskBg = (score) => {
    if (score >= 75) return "bg-red-50 border-red-200";
    if (score >= 50) return "bg-amber-50 border-orange-200";
    return "bg-emerald-50 border-green-200";
  };

  const getDecisionBadge = (decision) => {
    const styles = {
      Approved:
        "bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg shadow-green-500/30",
      Rejected:
        "bg-gradient-to-r from-red-500 to-rose-600 shadow-lg shadow-red-500/30",
      Pending:
        "bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30",
    };

    const icons = {
      Approved: <CheckCircle className="w-4 h-4" />,
      Rejected: <XCircle className="w-4 h-4" />,
      Pending: <AlertTriangle className="w-4 h-4" />,
    };

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold text-white ${styles[decision]}`}
      >
        {icons[decision]}
        {decision}
      </span>
    );
  };

  const getRuleStatusBadge = (status) => {
    const styles = {
      Pass: "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md",
      Fail: "bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-md",
      Flagged:
        "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md",
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-bold ${styles[status]}`}
      >
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Card */}
        <Header  setShowUploadModal={setShowUploadModal}/>

        {/* Cases Table Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                <tr>
                  <th className="text-left py-5 px-6 font-bold text-gray-700 uppercase text-xs tracking-wider">
                    Case No
                  </th>
                  <th className="text-left py-5 px-6 font-bold text-gray-700 uppercase text-xs tracking-wider">
                    Claim Number
                  </th>
                  <th className="text-left py-5 px-6 font-bold text-gray-700 uppercase text-xs tracking-wider">
                    Documents
                  </th>
                  <th className="text-left py-5 px-6 font-bold text-gray-700 uppercase text-xs tracking-wider">
                    Risk Score
                  </th>
                  <th className="text-left py-5 px-6 font-bold text-gray-700 uppercase text-xs tracking-wider">
                    Decision
                  </th>
                  <th className="text-left py-5 px-6 font-bold text-gray-700 uppercase text-xs tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {cases.map((caseItem) => (
                  <tr
                    key={caseItem.id}
                    className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-150"
                  >
                    <td className="py-5 px-6">
                      <span className="font-bold text-gray-900">
                        {caseItem.caseNo}
                      </span>
                    </td>
                    <td className="py-5 px-6">
                      <span className="text-gray-700 font-medium">
                        {caseItem.claimNumber}
                      </span>
                    </td>
                    <td className="py-5 px-6">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg border border-purple-200">
                        <FileText className="w-4 h-4 text-purple-600" />
                        <span className="text-purple-700 font-semibold text-sm">
                          {caseItem.documents.length} files
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      <div
                        className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl border-2 ${getRiskBg(
                          caseItem.riskScore
                        )}`}
                      >
                        <span
                          className={`text-2xl font-black bg-gradient-to-r ${getRiskColor(
                            caseItem.riskScore
                          )} bg-clip-text text-transparent`}
                        >
                          {caseItem.riskScore}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      {getDecisionBadge(caseItem.decision)}
                    </td>
                    <td className="py-5 px-6">
                      <button
                        onClick={() => setSelectedCase(caseItem)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-slate-700 to-slate-900 text-white rounded-xl hover:from-slate-800 hover:to-black transition-all duration-200 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                      >
                        <Eye className="w-4 h-4" />
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upload Documents Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-auto animate-in zoom-in-95 duration-200">
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-bold text-left">Upload Documents</h2>
                    <p className="text-blue-100 mt-2">
                      Create a new case by uploading required documents
                    </p>
                  </div>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                    disabled={processing}
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-8">
                {processing ? (
                  <div className="flex flex-col items-center justify-center py-16">
                    <div className="relative">
                      <div className="w-24 h-24 border-8 border-blue-100 rounded-full"></div>
                      <div className="w-24 h-24 border-8 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
                    </div>
                    <p className="text-2xl font-bold text-gray-800 mt-6">
                      {processingStep}
                    </p>
                    <p className="text-gray-600 mt-2">
                      Please wait while we process your documents...
                    </p>
                    <div className="flex gap-2 mt-6">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Claim Number */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">
                        Claim Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={uploadData.claimNumber}
                        onChange={(e) =>
                          setUploadData((prev) => ({
                            ...prev,
                            claimNumber: e.target.value,
                          }))
                        }
                        placeholder="Enter claim number (e.g., CLM-456793)"
                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 font-medium"
                      />
                    </div>

                    {/* FNOL Upload */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">
                        FNOL (First Notice of Loss){" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="group border-3 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer">
                        <div className="flex flex-col items-center">
                          <div className="p-4 bg-blue-100 rounded-2xl group-hover:bg-blue-200 transition-colors mb-4">
                            <FileText className="w-10 h-10 text-blue-600" />
                          </div>
                          <input
                            type="file"
                            onChange={(e) =>
                              handleFileUpload("fnol", e.target.files)
                            }
                            className="hidden"
                            id="fnol-upload"
                            accept=".pdf,.doc,.docx"
                          />
                          <label
                            htmlFor="fnol-upload"
                            className="cursor-pointer"
                          >
                            <span className="text-blue-600 hover:text-blue-700 font-bold text-lg">
                              Click to upload
                            </span>
                            <span className="text-gray-600 font-medium">
                              {" "}
                              or drag and drop
                            </span>
                          </label>
                          <p className="text-sm text-gray-500 mt-2 font-medium">
                            PDF, DOC, DOCX up to 10MB
                          </p>
                          {uploadData.fnol && (
                            <div className="mt-4 px-4 py-2 bg-green-100 border border-green-300 rounded-lg">
                              <p className="text-sm text-green-700 font-bold flex items-center gap-2">
                                <CheckCircle className="w-4 h-4" />
                                {uploadData.fnol.name}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Loss Report Upload */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">
                        Loss Report <span className="text-red-500">*</span>
                      </label>
                      <div className="group border-3 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer">
                        <div className="flex flex-col items-center">
                          <div className="p-4 bg-indigo-100 rounded-2xl group-hover:bg-indigo-200 transition-colors mb-4">
                            <FileText className="w-10 h-10 text-indigo-600" />
                          </div>
                          <input
                            type="file"
                            onChange={(e) =>
                              handleFileUpload("lossReport", e.target.files)
                            }
                            className="hidden"
                            id="loss-report-upload"
                            accept=".pdf,.doc,.docx"
                          />
                          <label
                            htmlFor="loss-report-upload"
                            className="cursor-pointer"
                          >
                            <span className="text-blue-600 hover:text-blue-700 font-bold text-lg">
                              Click to upload
                            </span>
                            <span className="text-gray-600 font-medium">
                              {" "}
                              or drag and drop
                            </span>
                          </label>
                          <p className="text-sm text-gray-500 mt-2 font-medium">
                            PDF, DOC, DOCX up to 10MB
                          </p>
                          {uploadData.lossReport && (
                            <div className="mt-4 px-4 py-2 bg-green-100 border border-green-300 rounded-lg">
                              <p className="text-sm text-green-700 font-bold flex items-center gap-2">
                                <CheckCircle className="w-4 h-4" />
                                {uploadData.lossReport.name}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Photos Upload */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">
                        Photos <span className="text-red-500">*</span>
                      </label>
                      <div className="group border-3 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer">
                        <div className="flex flex-col items-center">
                          <div className="p-4 bg-purple-100 rounded-2xl group-hover:bg-purple-200 transition-colors mb-4">
                            <FileText className="w-10 h-10 text-purple-600" />
                          </div>
                          <input
                            type="file"
                            onChange={(e) =>
                              handleFileUpload("photos", e.target.files)
                            }
                            className="hidden"
                            id="photos-upload"
                            accept="image/*"
                            multiple
                          />
                          <label
                            htmlFor="photos-upload"
                            className="cursor-pointer"
                          >
                            <span className="text-blue-600 hover:text-blue-700 font-bold text-lg">
                              Click to upload
                            </span>
                            <span className="text-gray-600 font-medium">
                              {" "}
                              or drag and drop
                            </span>
                          </label>
                          <p className="text-sm text-gray-500 mt-2 font-medium">
                            PNG, JPG, JPEG up to 10MB each (multiple files)
                          </p>
                          {uploadData.photos.length > 0 && (
                            <div className="mt-4 space-y-2 w-full">
                              {uploadData.photos.map((photo, idx) => (
                                <div
                                  key={idx}
                                  className="px-4 py-2 bg-green-100 border border-green-300 rounded-lg"
                                >
                                  <p className="text-sm text-green-700 font-bold flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4" />
                                    {photo.name}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Process Button */}
                    <button
                      onClick={processCase}
                      className="w-full px-6 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 font-bold text-lg shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 hover:scale-[1.02]"
                    >
                      Process & Create Case
                    </button>

                    {/* Info Box */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6">
                      <p className="text-sm text-blue-900 font-bold mb-3 flex items-center gap-2">
                        <Loader2 className="w-5 h-5" />
                        Processing Steps:
                      </p>
                      <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside font-medium">
                        <li>Create case record</li>
                        <li>OCR document extraction</li>
                        <li>AI analysis and validation</li>
                        <li>Apply business rules</li>
                        <li>Save to database</li>
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Review Modal */}
        {selectedCase && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
              <div className="sticky top-0 bg-gradient-to-r from-slate-800 to-slate-900 text-white p-8 rounded-t-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-bold">Case Review</h2>
                    <p className="text-slate-300 mt-2 font-medium">
                      {selectedCase.caseNo} - {selectedCase.claimNumber}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedCase(null)}
                    className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-8">
                {/* Case Summary Cards */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200">
                    <p className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-2">
                      Risk Score
                    </p>
                    <p
                      className={`text-5xl font-black bg-gradient-to-r ${getRiskColor(
                        selectedCase.riskScore
                      )} bg-clip-text text-transparent`}
                    >
                      {selectedCase.riskScore}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                    <p className="text-sm font-bold text-purple-600 uppercase tracking-wide mb-3">
                      Decision
                    </p>
                    {getDecisionBadge(selectedCase.decision)}
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-200">
                    <p className="text-sm font-bold text-amber-600 uppercase tracking-wide mb-2">
                      Documents
                    </p>
                    <p className="text-5xl font-black text-amber-600">
                      {selectedCase.documents.length}
                    </p>
                  </div>
                </div>

                {/* Uploaded Documents */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <FileText className="w-6 h-6 text-blue-600" />
                    Uploaded Documents
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedCase.documents.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl border-2 border-gray-200 hover:border-blue-400 transition-all duration-200 hover:shadow-md"
                      >
                        <div className="p-3 bg-blue-100 rounded-xl">
                          <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                        <span className="text-gray-800 font-bold flex-1">
                          {doc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rules Review */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    Rules & Validation
                  </h3>
                  <div className="space-y-4">
                    {selectedCase.rules.map((rule, index) => (
                      <div
                        key={index}
                        className="border-2 border-gray-200 rounded-xl p-6 bg-gradient-to-r from-white to-gray-50 hover:border-blue-400 hover:shadow-lg transition-all duration-200"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-gray-800 text-lg">
                            {rule.name}
                          </h4>
                          {getRuleStatusBadge(rule.status)}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                          <FileText className="w-4 h-4 text-blue-500" />
                          <span>Source: {rule.document}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <button className="flex-1 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 font-bold text-lg shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 hover:scale-[1.02]">
                    Approve Case
                  </button>
                  <button className="flex-1 px-8 py-4 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl hover:from-red-600 hover:to-rose-700 transition-all duration-200 font-bold text-lg shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 hover:scale-[1.02]">
                    Reject Case
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewUI;

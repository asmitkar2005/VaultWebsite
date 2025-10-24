import "react-toastify/dist/ReactToastify.css";
import React, { useState, useEffect, useRef } from "react";
import { Button } from "../components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Upload, ChevronDown, ChevronRight, X, Trash } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "../components/ui/popover";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandGroup,
  CommandEmpty,
} from "../components/ui/command";
import { toast } from "sonner";
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const initialFolderData = {
  "ID Proofs": [
    { id: 1, title: "Aadhar Card", date: "2023-10-05", fileUrl: "/uploads/aadhar.pdf" },
    { id: 2, title: "PAN Card", date: "2021-04-08", fileUrl: "/uploads/pan.pdf" },
  ],
  School: [
    { id: 3, title: "10th Marksheet", date: "2022-06-12", fileUrl: "/uploads/10th-marksheet.pdf" },
    { id: 4, title: "12th Marksheet", date: "2023-07-15", fileUrl: "/uploads/12th-marksheet.pdf" },
  ],
  College: [
    { id: 5, title: "SRM Semester 1", date: "2024-01-20", fileUrl: "/uploads/E0500WMORR.pdf" },
    { id: 6, title: "SRM Semester 2", date: "2024-07-01", fileUrl: "/uploads/sem2.pdf" },
    { id: 7, title: "SRM Semester 3", date: "2024-07-01", fileUrl: "/uploads/sem3.pdf" },
    { id: 8, title: "SRM Semester 4", date: "2024-07-01", fileUrl: "/uploads/sem4.pdf" },
    { id: 9, title: "SRM Semester 5", date: "2024-07-01", fileUrl: "/uploads/sem5.pdf" },
    { id: 10, title: "SRM Semester 6", date: "2024-07-01", fileUrl: "/uploads/sem6.pdf" },
    { id: 11, title: "SRM Semester 7", date: "2024-07-01", fileUrl: "/uploads/sem7.pdf" },
    { id: 12, title: "SRM Semester 8", date: "2024-07-01", fileUrl: "/uploads/sem8.pdf" },
  ],
  Certificates: [
    { id: 13, title: "Participations", date: "2023-09-10", fileUrl: "/uploads/python-cert.pdf" },
    { id: 14, title: "Hackathons", date: "2023-08-20", fileUrl: "/uploads/hackathon-cert.pdf" },
    { id: 15, title: "Internships", date: "2023-07-15", fileUrl: "/uploads/workshop-cert.pdf" },
  ],
};

const FOLDER_PIN = "1234";

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [folderData, setFolderData] = useState(initialFolderData);
  const [expandedFolders, setExpandedFolders] = useState({});
  const [protectedFolder] = useState("ID Proofs");
  const [pinInput, setPinInput] = useState("");
  const [showPinPrompt, setShowPinPrompt] = useState(false);
  const [pendingFolder, setPendingFolder] = useState("");
  const [accessGranted, setAccessGranted] = useState({});
  const [previewDoc, setPreviewDoc] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState("Select Folder");
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [trash, setTrash] = useState([]);
  const [showTrash, setShowTrash] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, doc: null, folder: "" });

  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");
  const navigate = useNavigate();
  const logoutTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const resetTimer = () => {
      if (logoutTimerRef.current) clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = setTimeout(() => {
        toast.warning("⏳ You were logged out due to inactivity.");
        const auth = getAuth();
        signOut(auth).then(() => navigate("/"));
      }, 60000);
    };

    const events = ["mousemove", "mousedown", "keydown", "touchstart"];
    events.forEach((event) => window.addEventListener(event, resetTimer));
    resetTimer();

    return () => {
      events.forEach((event) => window.removeEventListener(event, resetTimer));
      clearTimeout(logoutTimerRef.current);
    };
  }, []);

  const toggleFolder = (folderName) => {
    if (folderName === protectedFolder && !accessGranted[folderName]) {
      setPendingFolder(folderName);
      setShowPinPrompt(true);
      return;
    }
    setExpandedFolders((prev) => ({
      ...prev,
      [folderName]: !prev[folderName],
    }));
  };

  const handleView = (doc) => {
    setIsLoading(true);
    setPreviewDoc(doc);
  };

  const confirmDelete = (folder, doc) => {
    setDeleteConfirm({ show: true, doc, folder });
  };

  const handleDeleteConfirmed = () => {
    const { doc, folder } = deleteConfirm;
    setTrash((prev) => [...prev, { ...doc, folder }]);
    setFolderData((prev) => ({
      ...prev,
      [folder]: prev[folder].filter((d) => d.id !== doc.id),
    }));
    toast.success("🗑️ Moved to Trash");
    setDeleteConfirm({ show: false, doc: null, folder: "" });
  };

  const handleRestore = (doc) => {
    setFolderData((prev) => ({
      ...prev,
      [doc.folder]: [...(prev[doc.folder] || []), doc],
    }));
    setTrash((prev) => prev.filter((d) => d.id !== doc.id));
    toast.success("✅ Document restored");
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file || selectedFolder === "Select Folder") return alert("Please select a folder!");

    const newDoc = {
      id: Date.now(),
      title: file.name,
      date: new Date().toISOString().split("T")[0],
      fileUrl: URL.createObjectURL(file),
    };

    setFolderData((prev) => ({
      ...prev,
      [selectedFolder]: [...(prev[selectedFolder] || []), newDoc],
    }));
    toast.success("✅ File uploaded!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-100 px-6 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">📂 Your Document Vault</h1>
        <div className="flex gap-4 items-center">
          <Button onClick={() => setShowTrash((prev) => !prev)} variant="secondary">
            {showTrash ? "Back to Vault" : "🗑️ View Trash"}
          </Button>
          <Button variant="ghost" onClick={() => setDarkMode((prev) => !prev)}>
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {showTrash ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {trash.length === 0 && <p>No items in trash.</p>}
          <AnimatePresence>
            {trash.map((doc) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="bg-gray-100 dark:bg-gray-800 p-4 rounded shadow"
              >
                <h3 className="text-lg font-semibold">{doc.title}</h3>
                <p className="text-sm text-gray-500 mb-2">Folder: {doc.folder}</p>
                <Button onClick={() => handleRestore(doc)}>Restore</Button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <>
          {/* Upload section */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-10 flex items-center justify-between gap-4 flex-wrap"
          >
            <div>
              <h2 className="text-xl font-semibold mb-1">Upload a new document</h2>
              <p className="text-gray-500 dark:text-gray-300 text-sm">
                Add your school, college, or ID documents securely.
              </p>
            </div>

            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-48">
                  {selectedFolder}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-48 p-0">
                <Command>
                  <CommandInput placeholder="Select folder..." />
                  <CommandEmpty>No folder found.</CommandEmpty>
                  <CommandGroup>
                    {["School", "College", "ID Proofs", "Certificates"].map((folder) => (
                      <CommandItem
                        key={folder}
                        onSelect={() => {
                          setSelectedFolder(folder);
                          setPopoverOpen(false);
                        }}
                      >
                        {folder}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>

            <input type="file" accept=".pdf" id="file-upload" onChange={handleFileUpload} hidden />
            <Button onClick={() => document.getElementById("file-upload").click()}>
              <Upload className="w-4 h-4" /> Upload
            </Button>
          </motion.div>

          {/* Folders */}
          <div className="space-y-6">
            {Object.entries(folderData).map(([folderName, docs]) => (
              <div key={folderName} className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
                <button
                  onClick={() => toggleFolder(folderName)}
                  className="w-full flex justify-between items-center p-4 text-left text-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <span>{folderName}</span>
                  {expandedFolders[folderName] ? <ChevronDown /> : <ChevronRight />}
                </button>

                {expandedFolders[folderName] && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4 pb-4">
                    <AnimatePresence>
                      {docs.map((doc) => (
                        <motion.div
                          key={doc.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow"
                        >
                          <h3 className="text-md font-medium">{doc.title}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-300">
                            Uploaded on: {doc.date}
                          </p>

                          <div className="flex gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full"
                              onClick={() => handleView(doc)}
                            >
                              View
                            </Button>
                            <Button
                              size="sm"
                              className="w-full bg-red-600 text-white hover:bg-red-700"
                              onClick={() => confirmDelete(folderName, doc)}
                            >
                              Delete
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-80">
            <h2 className="text-lg font-bold mb-4 text-center">Confirm Deletion</h2>
            <p className="text-sm text-center mb-4">
              Are you sure you want to delete <strong>{deleteConfirm.doc.title}</strong>?
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDeleteConfirm({ show: false, doc: null, folder: "" })}>
                Cancel
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={handleDeleteConfirmed}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* PIN Prompt */}
      {showPinPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-80">
            <h2 className="text-xl font-bold mb-4 text-center">Enter PIN</h2>
            <input
              type="password"
              className="w-full border px-4 py-2 rounded mb-4"
              placeholder="Enter 4-digit PIN"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => { setShowPinPrompt(false); setPinInput(""); }}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  if (pinInput === FOLDER_PIN) {
                    setAccessGranted((prev) => ({ ...prev, [pendingFolder]: true }));
                    setExpandedFolders((prev) => ({ ...prev, [pendingFolder]: true }));
                    setShowPinPrompt(false);
                    setPinInput("");
                  } else {
                    alert("❌ Incorrect PIN");
                    setPinInput("");
                  }
                }}
              >
                Unlock
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg w-[90%] max-w-3xl relative">
            <button onClick={() => setPreviewDoc(null)} className="absolute top-2 right-2">
              <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
            <h2 className="text-xl font-bold mb-4 text-center">{previewDoc.title}</h2>
            {isLoading && (
              <div className="flex justify-center items-center h-96">
                <span className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500" />
              </div>
            )}
            <embed
              src={previewDoc.fileUrl}
              type="application/pdf"
              className="w-full h-96 border rounded mb-4"
              onLoad={() => setIsLoading(false)}
            />
            <div className="flex justify-end gap-3">
              <a href={previewDoc.fileUrl} target="_blank" rel="noreferrer">
                <Button variant="secondary">Preview in New Tab</Button>
              </a>
              <a href={previewDoc.fileUrl} download>
                <Button>Download as PDF</Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

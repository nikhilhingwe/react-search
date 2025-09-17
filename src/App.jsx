import { useEffect, useRef, useState } from "react";
import "./App.css";
import {
  Loader2,
  Search,
  Settings,
  Link as LinkIcon,
  ExternalLink,
} from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { dummyData } from "./data/dummyData";

const TABS = [
  { key: "all", label: "All" },
  { key: "files", label: "Files" },
  { key: "person", label: "Person" },
  { key: "chats", label: "Chats" },
];

const App = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [results, setResults] = useState([]);
  const [showTabs, setShowTabs] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  const settingsRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 200));

      let filtered = [];
      if (activeTab === "chats") {
        filtered = dummyData.chats.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase())
        );
      } else {
        filtered = dummyData.all.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase())
        );
        if (activeTab === "files") {
          filtered = filtered.filter((r) => r.type === "file");
        } else if (activeTab === "person") {
          filtered = filtered.filter((r) => r.type === "person");
        }
      }

      setResults(filtered);
      setLoading(false);
    };

    fetchData();
  }, [query, activeTab]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setShowSettings(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const getCount = (tabKey) => {
    if (tabKey === "chats") {
      return dummyData.chats.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase())
      ).length;
    }

    if (tabKey === "all") {
      return dummyData.all.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase())
      ).length;
    }

    if (tabKey === "person") {
      return dummyData.all.filter(
        (r) =>
          r.type === "person" &&
          r.name.toLowerCase().includes(query.toLowerCase())
      ).length;
    }

    if (tabKey === "files") {
      return dummyData.all.filter(
        (r) =>
          r.type === "file" &&
          r.name.toLowerCase().includes(query.toLowerCase())
      ).length;
    }

    return 0;
  };

  return (
    <div className="search-container">
      <motion.div
        className="search-box"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="search-header">
          {loading ? (
            <Loader2 className="animate search-icon" size={28} />
          ) : (
            <Search className="search-icon" size={28} />
          )}

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Searching is easier..."
          />

          <div className="search-header-right">
            <AnimatePresence mode="wait">
              {query ? (
                <motion.button
                  key="clear-btn"
                  className="clear-btn"
                  onClick={() => setQuery("")}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  Clear
                </motion.button>
              ) : (
                <motion.div
                  key="quick-access"
                  className="search-header-right"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <span>S</span>
                  <p>quick access</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Tabs row */}
        <AnimatePresence>
          {showTabs && results.length > 0 && (
            <motion.div
              className="search-tabs"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="tabs-left">
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    className={`tab-btn ${
                      activeTab === tab.key ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label} ({getCount(tab.key)})
                  </button>
                ))}
              </div>

              <div className="settings-wrapper" ref={settingsRef}>
                <Settings
                  size={24}
                  className="settings-icon"
                  onClick={() => setShowSettings((prev) => !prev)}
                  style={{
                    transform: showSettings ? "rotate(90deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                    cursor: "pointer",
                  }}
                />

                <AnimatePresence>
                  {showSettings && (
                    <motion.div
                      className="settings-dropdown"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h4>Tabs</h4>
                      {TABS.map((tab) => (
                        <div key={tab.key} className="settings-item">
                          <input
                            type="radio"
                            id={tab.key}
                            checked={activeTab === tab.key}
                            onChange={() => setActiveTab(tab.key)}
                          />
                          <label htmlFor={tab.key}>{tab.label}</label>
                        </div>
                      ))}

                      <div className="settings-item toggle">
                        <label>
                          <input
                            type="checkbox"
                            checked={showTabs}
                            onChange={() => setShowTabs((p) => !p)}
                          />
                          Show Tabs Row
                        </label>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {results.length > 0 && (
            <motion.div
              key="results-container"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "tween", duration: 0.6, ease: "easeInOut" }}
              style={{
                overflow: "hidden",
              }}
            >
              <div
                className="results-scroll"
                style={{
                  maxHeight: "350px", // ≈7 items
                  overflowY: results.length > 7 ? "auto" : "visible",
                  paddingRight: results.length > 7 ? "6px" : 0,
                }}
              >
                {results.map((item) => (
                  <motion.div
                    className="result-item"
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.type === "person" ? (
                      <>
                        <div className="image-component">
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="avatar"
                          />
                          <span className={`badge ${item.badge}`}></span>
                        </div>
                        <div>
                          <p className="name">{item.name}</p>
                          <p className="status">{item.status}</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="file-icon">{item.icon}</div>
                        <div>
                          <p className="name">{item.name}</p>
                          <p className="status">{item.status}</p>
                        </div>
                      </>
                    )}

                    <div className="result-actions">
                      <a
                        href={item.url}
                        target="_self"
                        rel="noopener noreferrer"
                      >
                        <LinkIcon size={18} style={{ color: "gray" }} />
                      </a>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div>
                          <ExternalLink size={18} style={{ color: "gray" }} />
                          <p>New Tab</p>
                        </div>
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default App;


import React, { useContext, useState } from "react";
import notecontext from "../context/notes/NotesContext";
import Notes from "./Notes";
import "./Dashboard.css";

const Dashboard = ({ showAlert }) => {
  const { notes } = useContext(notecontext);
  const [activeView, setActiveView] = useState("dashboard");

  const totalNotes = notes.length;
  const pinnedNotes = notes.filter((note) => note.pinned).length;
  const unpinnedNotes = totalNotes - pinnedNotes;

  return (
    <div className="qb-dashboard">

      {/* Sidebar */}
      <aside className="qb-sidebar">

        <div className="qb-sidebar-brand">
          <i className="fas fa-book-open"></i>
          <span>Workspace</span>
        </div>

        <p className="qb-sidebar-label">MENU</p>

        <button
          className={`qb-sidebar-link ${
            activeView === "dashboard" ? "active" : ""
          }`}
          onClick={() => setActiveView("dashboard")}
        >
          <i className="fas fa-th-large"></i>
          Dashboard
        </button>

        <button
          className={`qb-sidebar-link ${
            activeView === "all" ? "active" : ""
          }`}
          onClick={() => setActiveView("all")}
        >
          <i className="fas fa-sticky-note"></i>
          All Notes
          <span className="qb-count">{totalNotes}</span>
        </button>

        <button
          className={`qb-sidebar-link ${
            activeView === "pinned" ? "active" : ""
          }`}
          onClick={() => setActiveView("pinned")}
        >
          <i className="fas fa-thumbtack"></i>
          Pinned Notes
          <span className="qb-count">{pinnedNotes}</span>
        </button>

        <button className="qb-sidebar-link" disabled>
          <i className="fas fa-archive"></i>
          Archive
          <small>Soon</small>
        </button>

        <button className="qb-sidebar-link" disabled>
          <i className="fas fa-trash-alt"></i>
          Trash
          <small>Soon</small>
        </button>

        <hr />

        <p className="qb-sidebar-label">PREFERENCES</p>

        <button className="qb-sidebar-link" disabled>
          <i className="fas fa-moon"></i>
          Dark Mode
          <small>Soon</small>
        </button>

        <button className="qb-sidebar-link" disabled>
          <i className="fas fa-user-circle"></i>
          My Profile
          <small>Soon</small>
        </button>

        <div className="qb-sidebar-footer">
          <strong>Quickbook</strong>
          <p>Your personal digital notebook.</p>
        </div>

      </aside>

      {/* Main Dashboard */}
      <main className="qb-dashboard-main">

        {activeView === "dashboard" && (
          <>
            <div className="qb-welcome-banner">

              <div>
                <span className="qb-welcome-label">
                  YOUR PERSONAL WORKSPACE
                </span>

                <h1>Welcome to Quickbook!</h1>

                <p>
                  Capture your ideas, organize your thoughts
                  and stay productive.
                </p>

                <button
                  className="btn btn-light"
                  onClick={() => {
                    document
                      .getElementById("qb-notes-section")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <i className="fas fa-plus me-2"></i>
                  Manage Notes
                </button>
              </div>

              <i className="fas fa-book-open qb-welcome-icon"></i>

            </div>

            {/* Statistics */}
            <div className="qb-stats-grid">

              <div className="qb-stat-card">
                <div className="qb-stat-icon qb-icon-blue">
                  <i className="fas fa-sticky-note"></i>
                </div>
                <div>
                  <p>Total Notes</p>
                  <h2>{totalNotes}</h2>
                </div>
              </div>

              <div className="qb-stat-card">
                <div className="qb-stat-icon qb-icon-orange">
                  <i className="fas fa-thumbtack"></i>
                </div>
                <div>
                  <p>Pinned Notes</p>
                  <h2>{pinnedNotes}</h2>
                </div>
              </div>

              <div className="qb-stat-card">
                <div className="qb-stat-icon qb-icon-green">
                  <i className="fas fa-folder-open"></i>
                </div>
                <div>
                  <p>Other Notes</p>
                  <h2>{unpinnedNotes}</h2>
                </div>
              </div>

            </div>
          </>
        )}

        {activeView !== "dashboard" && (
          <div className="qb-page-heading">
            <h2>
              {activeView === "pinned"
                ? "Pinned Notes"
                : "All Notes"}
            </h2>

            <p>
              {activeView === "pinned"
                ? "Quick access to your important notes."
                : "Manage and organize all your notes."}
            </p>
          </div>
        )}

        {/* Existing Notes Component */}
        <section id="qb-notes-section" className="qb-notes-section">

          <Notes
            showAlert={showAlert}
            view={activeView}
          />

        </section>

      </main>

    </div>
  );
};

export default Dashboard;

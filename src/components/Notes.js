import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import notecontext from "../context/notes/NotesContext";
import Noteitem from "./Noteitem";
import AddNote from "./AddNote";
import SearchBar from "./SearchBar";

const Notes = (props) => {
  const context = useContext(notecontext);
  let navigate = useNavigate();
  const { notes, getNotes, editNote } = context;
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getNotes();
    } else {
      navigate("/login");
    }
    // eslint-disable-next-line
  }, []);

  const ref = useRef(null);
  const refClose = useRef(null);
  const [note, setNote] = useState({
    id: "",
    etitle: "",
    edescription: "",
    etag: "default",
  });

  const updateNote = (currentNote) => {
    ref.current.click();
    setNote({
      id: currentNote._id,
      etitle: currentNote.title,
      edescription: currentNote.description,
      etag: currentNote.tag,
    });
  };

  const handleClick = (e) => {
    editNote(note.id, note.etitle, note.edescription, note.etag);
    refClose.current.click();
    props.showAlert("Note updated successfully", "success");
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  // Search: keep notes whose title, description or tag contains the text
  const query = searchTerm.trim().toLowerCase();
  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(query) ||
      n.description.toLowerCase().includes(query) ||
      (n.tag || "").toLowerCase().includes(query);

    const matchesView = props.view !== "pinned" || n.pinned;

    return matchesSearch && matchesView;
  });

  // Pin: split the result into pinned notes and the rest
  const pinnedNotes = filteredNotes.filter((n) => n.pinned);
  const otherNotes = filteredNotes.filter((n) => !n.pinned);

  return (
    <>
      {props.view !== "pinned" && <AddNote showAlert={props.showAlert} />}
      <button
        ref={ref}
        type="button"
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Launch demo modal
      </button>

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Edit Note
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="etitle" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="etitle"
                    name="etitle"
                    value={note.etitle}
                    onChange={onChange}
                    minLength="5"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="edescription" className="form-label">
                    Description
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="edescription"
                    name="edescription"
                    value={note.edescription}
                    onChange={onChange}
                    minLength="5"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="etag" className="form-label">
                    Tag
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="etag"
                    name="etag"
                    value={note.etag}
                    onChange={onChange}
                    minLength="5"
                    required
                  />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button
                ref={refClose}
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                disabled={
                  note.etitle.length < 5 || note.edescription.length < 5
                }
                onClick={handleClick}
                type="button"
                className="btn btn-primary"
              >
                Update Note
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="my-3">
        <h2>{props.view === "pinned" ? "Your Pinned Notes" : "Your Notes"}</h2>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {filteredNotes.length === 0 && (
          <div className="text-center text-muted my-5">
            <i
              className="fas fa-sticky-note mb-3"
              style={{ fontSize: "40px", opacity: 0.5 }}
            ></i>

            <h5>
              {searchTerm.trim()
                ? "No matching notes"
                : props.view === "pinned"
                  ? "No pinned notes yet"
                  : "No notes yet"}
            </h5>

            <p>
              {searchTerm.trim()
                ? "Try searching with a different keyword."
                : props.view === "pinned"
                  ? "Pin your important notes to find them here."
                  : "Create your first note to get started."}
            </p>
          </div>
        )}

        {pinnedNotes.length > 0 && (
          <>
            <h5 className="mt-3">Pinned</h5>
            <div className="row">
              {pinnedNotes.map((n) => (
                <Noteitem
                  key={n._id}
                  updateNote={updateNote}
                  showAlert={props.showAlert}
                  note={n}
                />
              ))}
            </div>
          </>
        )}

        {otherNotes.length > 0 && (
          <>
            {pinnedNotes.length > 0 && <h5 className="mt-3">Others</h5>}
            <div className="row">
              {otherNotes.map((n) => (
                <Noteitem
                  key={n._id}
                  updateNote={updateNote}
                  showAlert={props.showAlert}
                  note={n}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Notes;

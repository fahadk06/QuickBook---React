import React, { useContext } from 'react'
import notecontext from "../context/notes/NotesContext"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan, faPenToSquare } from '@fortawesome/free-regular-svg-icons'
import { faThumbtack } from '@fortawesome/free-solid-svg-icons'

const Noteitem = (props) => {
  const context = useContext(notecontext);
  const { deleteNote, pinNote } = context;
  const { note, updateNote } = props;
  return (
    <div className="col-sm-6 col-lg-4 col-xl-3 mb-4">
      <div className={`card note-card h-100 ${note.pinned ? "pinned" : ""}`}>
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title mb-2">{note.title}</h5>
            <FontAwesomeIcon
              icon={faThumbtack}
              className={`ms-2 mt-1 ${note.pinned ? "text-primary" : "text-secondary"}`}
              title={note.pinned ? "Unpin note" : "Pin note"}
              onClick={() => {
                pinNote(note._id, !note.pinned);
                props.showAlert(note.pinned ? "Note unpinned" : "Note pinned", "success");
              }}
            />
          </div>
          {note.tag && <span className="note-tag mb-2">{note.tag}</span>}
          <p className="card-text note-desc">{note.description}</p>
          <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
            <small className="text-muted">{new Date(note.date).toLocaleDateString()}</small>
            <div>
              <FontAwesomeIcon icon={faPenToSquare} className="ms-3 text-secondary" title="Edit note" onClick={() => { updateNote(note) }} />
              <FontAwesomeIcon icon={faTrashCan} className="ms-3 text-danger" title="Delete note" onClick={() => { deleteNote(note._id); props.showAlert("Note deleted successfully", "success"); }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Noteitem
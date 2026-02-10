import { useState } from 'react';
import { basics } from "@/database/data.json";
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import '../styles.css';

export default function About() {
  const [summary, setSummary] = useState(basics.summary);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempText, setTempText] = useState("");

  const handleEdit = () => {
    setTempText(summary);
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSummary(tempText);
    setIsModalOpen(false);
  };

  return (
    <div className="about-container">
      <p className="about-text">{summary}</p>
      
      <div className="edit-btn-floating no-print">
        <Button variant="ghost" onClick={handleEdit} title="Editar Sobre mí">✏️</Button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Editar Sobre mí">
        <form onSubmit={handleSave} className="form-col">
          <div className="form-group">
            <label>Resumen:</label>
            <textarea 
              className="form-textarea" 
              rows="8" 
              value={tempText} 
              onChange={(e) => setTempText(e.target.value)} 
            />
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="primary">Guardar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
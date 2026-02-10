import { useState } from 'react';
import { education as initialEdu } from "@/database/data.json";
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import '../styles.css';

export default function Education() {
  const [educations, setEducations] = useState(initialEdu.map(e => ({
    ...e, id: crypto.randomUUID()
  })));
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ institution: '', area: '', startDate: '', endDate: '' });

  const formatYears = (start, end) => {
    const startYear = new Date(start).getFullYear() || start;
    const endYear = end ? new Date(end).getFullYear() : "Cursando";
    return `${startYear} - ${endYear}`;
  };

  const openModal = (edu = null) => {
    if (edu) {
      setCurrentId(edu.id);
      setFormData({ ...edu });
    } else {
      setCurrentId(null);
      setFormData({ institution: '', area: '', startDate: '', endDate: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (currentId) {
      setEducations(educations.map(ed => ed.id === currentId ? { ...ed, ...formData } : ed));
    } else {
      setEducations([...educations, { ...formData, id: crypto.randomUUID() }]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm("¿Borrar esta educación?")) setEducations(educations.filter(e => e.id !== id));
  };

  return (
    <>
      <ul className="list-none">
        {educations.map((edu) => (
          <li key={edu.id} className="card-item mb-6">
            <article>
              <header className="card-header">
                <div className="header-left">
                  <h3 className="text-title">{edu.institution}</h3>
                  <h4 className="text-subtitle">{edu.area}</h4>
                </div>
                <div className="header-right">
                  <time className="text-time">{formatYears(edu.startDate, edu.endDate)}</time>
                  <div className="btn-group no-print">
                    <Button variant="ghost" onClick={() => openModal(edu)}>✏️</Button>
                    <Button variant="danger" onClick={() => handleDelete(edu.id)}>🗑️</Button>
                  </div>
                </div>
              </header>
            </article>
          </li>
        ))}
      </ul>
      
      <Button variant="dashed" onClick={() => openModal(null)} className="no-print add-button">
        + Agregar Educación
      </Button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={currentId ? 'Editar' : 'Nueva Educación'}>
        <form onSubmit={handleSave} className="form-col">
          <div className="form-group">
            <label>Institución:</label>
            <input className="form-input" required value={formData.institution} onChange={e => setFormData({...formData, institution: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Área / Título:</label>
            <input className="form-input" required value={formData.area} onChange={e => setFormData({...formData, area: e.target.value})} />
          </div>
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
               <label>Inicio:</label>
               <input className="form-input" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
            </div>
            <div className="form-group" style={{flex: 1}}>
               <label>Fin:</label>
               <input className="form-input" placeholder="Cursando" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
            </div>
          </div>
          <div className="modal-actions">
             <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
             <Button type="submit" variant="primary">Guardar</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
import { useState } from 'react';
import { work as initialWork } from "@/database/data.json";
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import '../styles.css';

export default function Experience() {
  const [works, setWorks] = useState(initialWork.map(w => ({
    ...w,
    id: w.name + Math.random().toString(36).substr(2, 9)
  })));

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEditingId, setCurrentEditingId] = useState(null);
  
  // Estado del formulario
  const [formData, setFormData] = useState({
    name: '', position: '', startDate: '', endDate: '', summary: '', skills: []
  });
  const [skillInput, setSkillInput] = useState('');

  // --- HELPERS ---
  const formatYears = (start, end) => {
    const startYear = new Date(start).getFullYear() || start;
    const endYear = end ? new Date(end).getFullYear() : "Actual";
    return `${startYear} - ${endYear}`;
  };

  const handleDelete = (id) => {
    if (confirm('¿Eliminar esta experiencia?')) {
      setWorks(works.filter(w => w.id !== id));
    }
  };

  const openModal = (work = null) => {
    if (work) {
      setCurrentEditingId(work.id);
      setFormData({
        name: work.name, position: work.position,
        startDate: work.startDate, endDate: work.endDate, // Cargar fecha fin
        summary: work.summary, skills: [...work.skills]
      });
    } else {
      setCurrentEditingId(null);
      setFormData({ name: '', position: '', startDate: '', endDate: '', summary: '', skills: [] });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (currentEditingId) {
      setWorks(works.map(w => w.id === currentEditingId ? { ...w, ...formData } : w));
    } else {
      const newWork = { ...formData, id: crypto.randomUUID() };
      setWorks([...works, newWork]);
    }
    setIsModalOpen(false);
  };

  const addSkill = () => {
    const val = skillInput.trim();
    if (val && !formData.skills.includes(val)) {
      setFormData({ ...formData, skills: [...formData.skills, val] });
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  return (
    <>
      <ul className="list-none">
        {works.map((work) => (
          <li key={work.id} className="card-item mb-6">
            <article>
              <header className="card-header">
                <div className="header-left">
                  <h3 className="text-title">{work.name}</h3>
                  <h4 className="text-subtitle">{work.position}</h4>
                </div>
                
                <div className="header-right">
                  <time className="text-time">{formatYears(work.startDate, work.endDate)}</time>
                  <div className="btn-group no-print">
                    <Button variant="ghost" onClick={() => openModal(work)} title="Editar">✏️</Button>
                    <Button variant="danger" onClick={() => handleDelete(work.id)} title="Eliminar">🗑️</Button>
                  </div>
                </div>
              </header>

              <footer>
                {/* CAMBIO: Usamos tu clase .skills para el diseño exacto */}
                <div className="skills">
                  {work.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                </div>
                <p className="text-body">{work.summary}</p>
              </footer>
            </article>
          </li>
        ))}
      </ul>

      <Button variant="dashed " onClick={() => openModal(null)} className="no-print add-button">
        + Agregar Experiencia
      </Button>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentEditingId ? 'Editar Experiencia' : 'Nueva Experiencia'}
      >
        <form onSubmit={handleSave} className="form-col">
          <div className="form-group">
              <label>Empresa:</label>
              <input className="form-input" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>

          <div className="form-group">
            <label>Cargo:</label>
            <input className="form-input" required value={formData.position} onChange={e => setFormData({...formData, position: e.target.value})} />
          </div>

          {/* CAMBIO: Agregamos inputs para Fecha Inicio y Fin en una fila */}
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
               <label>Inicio:</label>
               <input className="form-input" placeholder="Ej: 2020" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
            </div>
            <div className="form-group" style={{flex: 1}}>
               <label>Fin:</label>
               <input className="form-input" placeholder="Ej: Actual" value={formData.endDate || ''} onChange={e => setFormData({...formData, endDate: e.target.value})} />
            </div>
          </div>

          <div className="form-group">
            <label>Habilidades:</label>
            <div className="skill-input-row">
              <input 
                className="form-input" 
                placeholder="Ej: React (Enter)" 
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              />
              <Button onClick={addSkill}>Add</Button>
            </div>
            {/* Vista previa en el modal */}
            <div className="skills mt-2">
              {formData.skills.map(skill => (
                <Badge key={skill} onRemove={() => removeSkill(skill)}>{skill}</Badge>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Resumen:</label>
            <textarea className="form-textarea" rows="4" value={formData.summary} onChange={e => setFormData({...formData, summary: e.target.value})} />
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
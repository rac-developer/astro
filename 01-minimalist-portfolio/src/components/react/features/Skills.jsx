import { useState } from 'react';
import { skills as initialSkills } from "@/database/data.json";
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import '../styles.css';

export default function Skills() {
  const [flatSkills, setFlatSkills] = useState(
    initialSkills.flatMap(cat => cat.keywords)
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (newSkill.trim()) {
      setFlatSkills([...flatSkills, newSkill.trim()]);
      setNewSkill('');
      setIsModalOpen(false);
    }
  };

  const handleRemove = (skillToRemove) => {
    setFlatSkills(flatSkills.filter(s => s !== skillToRemove));
  };

  return (
    <>
      <div className="skills">
        {flatSkills.map((skill, index) => (
          <div key={`${skill}-${index}`} className="relative">
            <Badge onRemove={() => handleRemove(skill)}>
              {skill}
            </Badge>
          </div>
        ))}
        
        {/* CAMBIO AQUÍ: Usamos la nueva clase CSS limpia */}
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="btn-skill-add no-print"
          title="Agregar Habilidad"
        >
          +
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Agregar Habilidad">
        <form onSubmit={handleAdd} className="form-col">
          <div className="form-group">
            <label>Habilidad:</label>
            <input 
              className="form-input" 
              autoFocus
              required
              placeholder="Ej: Astro" 
              value={newSkill} 
              onChange={e => setNewSkill(e.target.value)} 
            />
          </div>
          
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="primary">Agregar</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}

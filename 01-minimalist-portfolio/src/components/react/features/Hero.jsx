import { useState } from 'react';
import { basics } from "@/database/data.json";
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import '../styles.css';

const WorldMapIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
    <path d="M2 12h20"></path>
  </svg>
);

const cleanUrl = (url) => {
  try {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  } catch (e) { return url; }
}

export default function Hero() {
  const [profile, setProfile] = useState({
    name: basics.name,
    image: basics.image,
    city: basics.location.city,
    region: basics.location.region
  });

  // CAMBIO 1: El estado inicial toma el array de strings directamente
  const [links, setLinks] = useState(basics.profiles);
  
  // Modales
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  
  // Inputs Temporales
  const [newUrl, setNewUrl] = useState('');
  const [tempProfile, setTempProfile] = useState({ name: '', city: '', region: '' });

  // --- IMAGEN ---
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfile({ ...profile, image: URL.createObjectURL(file) });
  };

  // --- LINKS ---
  const handleAddLink = (e) => {
    e.preventDefault();
    if (newUrl.trim()) {
      let finalUrl = newUrl.trim();
      
      // Agregamos https si no tiene protocolo y NO es un teléfono (+) o mailto
      // Esto permite agregar "+58..." sin que se rompa poniendole https:// delante
      if (!/^(https?:\/\/|mailto:|tel:|\+)/i.test(finalUrl)) {
        finalUrl = 'https://' + finalUrl;
      }

      // CAMBIO 2: Guardamos el string directo, no un objeto
      setLinks([...links, finalUrl]);
      setNewUrl('');
      setIsLinkModalOpen(false);
    }
  };

  const handleRemoveLink = (index) => setLinks(links.filter((_, i) => i !== index));

  // --- PERFIL ---
  const openProfileModal = () => {
    setTempProfile({ 
      name: profile.name, 
      city: profile.city, 
      region: profile.region 
    });
    setIsProfileModalOpen(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile({ 
      ...profile, 
      name: tempProfile.name, 
      city: tempProfile.city, 
      region: tempProfile.region 
    });
    setIsProfileModalOpen(false);
  };

  return (
    <div className="hero-container">
      <div className="hero-info">
        <h1 className="hero-title">
          {profile.name}
          <Button 
            variant="minimal" 
            onClick={openProfileModal} 
            title="Editar perfil"
            className="no-print"
          >
            ✏️
          </Button>
        </h1>
        
        <span className="hero-location">
          <WorldMapIcon />
          {profile.city}, {profile.region}
          <Button 
            variant="minimal" 
            onClick={openProfileModal} 
            title="Editar ubicación"
            className="no-print"
          >
            ✏️
          </Button>
        </span>

        <footer className="hero-footer">
          {/* CAMBIO 3: Mapeamos directamente el array de strings */}
          {links.map((link, index) => (
            <div key={index} className="link-row">
              <a href={link} className="hero-link" target="_blank" rel="noopener noreferrer">
                {cleanUrl(link)}
              </a>
              <button onClick={() => handleRemoveLink(index)} className="link-remove-btn no-print">×</button>
            </div>
          ))}

          <button 
            onClick={() => setIsLinkModalOpen(true)} 
            className="btn-skill-add no-print"
            title="Agregar URL"
            style={{ marginTop: '5px' }} 
          >
            +
          </button>
        </footer>
      </div>

      <div className="hero-image-wrapper group">
        <img src={profile.image} alt={profile.name} className="hero-image" />
        <label className="edit-overlay no-print">
          <span className="edit-text">Cambiar<br/>Foto</span>
          <input type="file" accept="image/*" className="hidden" style={{display: 'none'}} onChange={handleImageChange}/>
        </label>
      </div>

      {/* --- MODAL AGREGAR LINK --- */}
      <Modal isOpen={isLinkModalOpen} onClose={() => setIsLinkModalOpen(false)} title="Agregar Enlace">
        <form onSubmit={handleAddLink} className="form-col">
          <div className="form-group">
            <label>URL o Dato de contacto:</label>
            <input 
              type="text" className="form-input" required autoFocus
              placeholder="Ej: linkedin.com/in/tu-perfil o +58..." 
              value={newUrl} onChange={e => setNewUrl(e.target.value)} 
            />
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsLinkModalOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="primary">Agregar</Button>
          </div>
        </form>
      </Modal>

      {/* --- MODAL EDITAR PERFIL --- */}
      <Modal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} title="Editar Perfil">
        <form onSubmit={handleSaveProfile} className="form-col">
          <div className="form-group">
            <label>Nombre:</label>
            <input 
              className="form-input" required
              value={tempProfile.name} 
              onChange={e => setTempProfile({ ...tempProfile, name: e.target.value })} 
            />
          </div>
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
                <label>Ciudad:</label>
                <input 
                className="form-input" required
                value={tempProfile.city} 
                onChange={e => setTempProfile({ ...tempProfile, city: e.target.value })} 
                />
            </div>
            <div className="form-group" style={{flex: 1}}>
                <label>Región / País:</label>
                <input 
                className="form-input" required
                value={tempProfile.region} 
                onChange={e => setTempProfile({ ...tempProfile, region: e.target.value })} 
                />
            </div>
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsProfileModalOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="primary">Guardar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
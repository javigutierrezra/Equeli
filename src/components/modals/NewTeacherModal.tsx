import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { X, Award, CheckCircle2 } from 'lucide-react';

interface NewTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewTeacherModal: React.FC<NewTeacherModalProps> = ({ isOpen, onClose }) => {
  const { addTeacher, clubSettings } = useEqueli();

  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState<'Salto de Obstáculos' | 'Doma Clásica / Asiento' | 'Iniciación Infantil & Ponys' | 'Polo & Galope'>('Salto de Obstáculos');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [weeklyHours, setWeeklyHours] = useState(25);
  const [selectedArenas, setSelectedArenas] = useState<string[]>([(clubSettings.arenasAvailable && clubSettings.arenasAvailable[0]) || 'Pista de Salto Principal']);
  const [bio, setBio] = useState('');

  if (!isOpen) return null;

  const toggleArena = (arena: string) => {
    if (selectedArenas.includes(arena)) {
      setSelectedArenas(selectedArenas.filter(a => a !== arena));
    } else {
      setSelectedArenas([...selectedArenas, arena]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addTeacher({
      name,
      specialty,
      phone: phone || '+34 622 111 222',
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@equeli-club.com`,
      avatarUrl: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 800)}?auto=format&fit=crop&w=300&q=80`,
      assignedArenas: selectedArenas.length > 0 ? selectedArenas : [(clubSettings.arenasAvailable && clubSettings.arenasAvailable[0]) || 'Pista Principal'],
      totalStudentsActive: 0,
      weeklyHours: Number(weeklyHours),
      status: 'Activo',
      bio: bio || `Instructor/a ecuestre con dedicación a la formación técnica y bienestar equino.`
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-5 shadow-2xl my-8">
        
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <h3 className="text-lg font-black text-[#2c1a0e] flex items-center space-x-2">
            <Award className="w-5 h-5 text-[#1e5631]" />
            <span>Incorporar Nuevo Profesor o Instructor</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Nombre y Apellido *</label>
              <input
                type="text"
                required
                placeholder="Ej. Rodrigo Álvarez"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Especialidad Principal</label>
              <select
                value={specialty}
                onChange={e => setSpecialty(e.target.value as any)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                <option value="Salto de Obstáculos">Salto de Obstáculos</option>
                <option value="Doma Clásica / Asiento">Doma Clásica / Asiento</option>
                <option value="Iniciación Infantil & Ponys">Iniciación Infantil & Ponys</option>
                <option value="Polo & Galope">Polo & Galope</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Email Profesional</label>
              <input
                type="email"
                placeholder="profesor@club.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Teléfono Móvil</label>
              <input
                type="text"
                placeholder="+34 600 123 456"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Carga Horaria Semanal (Horas)</label>
              <input
                type="number"
                min={5}
                max={50}
                value={weeklyHours}
                onChange={e => setWeeklyHours(Number(e.target.value))}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Pistas Habilitadas</label>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(clubSettings.arenasAvailable || []).map(arena => (
                  <button
                    key={arena}
                    type="button"
                    onClick={() => toggleArena(arena)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                      selectedArenas.includes(arena)
                        ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                        : 'bg-[#faf7f2] border border-[#e8ded3] text-[#5a3e2b] hover:bg-[#ede5d8]'
                    }`}
                  >
                    {arena}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Trayectoria y Certificaciones</label>
            <textarea
              rows={2}
              placeholder="Ej. Técnico Deportivo Nivel 2 en Hípica, jinete competidor en Gran Premio..."
              value={bio}
              onChange={e => setBio(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631] resize-none"
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#f0e8dc]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] text-xs font-bold transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Registrar Profesor</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

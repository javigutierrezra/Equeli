import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Plus, Phone, Mail, ArrowRight } from 'lucide-react';

interface AdminTeachersProps {
  onOpenNewTeacher: () => void;
}

export const AdminTeachers: React.FC<AdminTeachersProps> = ({ onOpenNewTeacher }) => {
  const { teachers, students, loginAs } = useEqueli();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] flex items-center space-x-2">
            <span>👩‍🏫 Plantilla de Profesores & Entrenadores</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-1">
            Gestión de instructores certificados, especialidades, pistas asignadas y carga horaria semanal.
          </p>
        </div>

        <button
          onClick={onOpenNewTeacher}
          className="px-5 py-2.5 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-1.5 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Añadir Nuevo Profesor</span>
        </button>
      </div>

      {/* Teachers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map(teacher => {
          const teacherStudentsCount = students.filter(s => s.assignedTeacherId === teacher.id).length;

          return (
            <div
              key={teacher.id}
              className="bg-white rounded-3xl border border-[#e8ded3] hover:border-[#1e5631]/40 p-6 space-y-4 shadow-xs transition flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Avatar & Header */}
                <div className="flex items-start space-x-4">
                  <img
                    src={teacher.avatarUrl}
                    alt={teacher.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#e8ded3]"
                  />
                  <div>
                    <h3 className="font-black text-[#2c1a0e] text-base">{teacher.name}</h3>
                    <span className="text-xs font-bold text-[#7a481f] block mt-0.5">
                      {teacher.specialty}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631] font-bold mt-1 inline-block">
                      {teacher.status}
                    </span>
                  </div>
                </div>

                {/* Bio snippet */}
                <p className="text-xs text-[#5a3e2b] bg-[#faf7f2] p-3 rounded-2xl border border-[#e8ded3] leading-relaxed italic">
                  "{teacher.bio}"
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-[#fbf9f4] p-2.5 rounded-xl border border-[#ebdccb] text-center">
                    <span className="text-[10px] text-[#7a5c43] block">Alumnos Asignados</span>
                    <strong className="text-[#54331c] font-black text-sm">{teacherStudentsCount} alumnos</strong>
                  </div>
                  <div className="bg-[#fbf9f4] p-2.5 rounded-xl border border-[#ebdccb] text-center">
                    <span className="text-[10px] text-[#7a5c43] block">Carga Semanal</span>
                    <strong className="text-[#2c1a0e] font-black text-sm">{teacher.weeklyHours} horas/sem</strong>
                  </div>
                </div>

                {/* Assigned Arenas */}
                <div className="text-xs space-y-1">
                  <span className="text-[11px] font-semibold text-[#7a5c43] block">Pistas Asignadas:</span>
                  <div className="flex flex-wrap gap-1">
                    {(teacher.assignedArenas || []).map((ar, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-[#ede3d5] text-[#54331c] font-bold">
                        {ar}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact info */}
                <div className="space-y-1 text-xs text-[#7a5c43] pt-1">
                  <p className="flex items-center space-x-2">
                    <Phone className="w-3.5 h-3.5 text-[#8a6e57]" />
                    <span>{teacher.phone}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Mail className="w-3.5 h-3.5 text-[#8a6e57]" />
                    <span>{teacher.email}</span>
                  </p>
                </div>
              </div>

              {/* Action Button: Jump into this teacher's view */}
              <div className="pt-2 border-t border-[#f0e8dc]">
                <button
                  onClick={() => loginAs('teacher', teacher.id)}
                  className="w-full py-2.5 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs transition flex items-center justify-center space-x-1.5 shadow-sm"
                >
                  <span>Ver Portal como este Profesor</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

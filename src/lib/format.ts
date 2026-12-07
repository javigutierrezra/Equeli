export function formatCLP(amount: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatTimeCL(iso: string): string {
  return new Date(iso).toLocaleTimeString('es-CL', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateCL(iso: string): string {
  return new Date(iso).toLocaleDateString('es-CL', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function formatDateTimeCL(iso: string): string {
  return `${formatDateCL(iso)} · ${formatTimeCL(iso)}`;
}

export const ROLE_LABELS: Record<string, string> = {
  owner: 'Propietario',
  admin: 'Administrador',
  teacher: 'Profesor',
  student: 'Alumno',
  guardian: 'Apoderado',
};

export const PAYMENT_STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending: { label: 'Pendiente', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  in_review: { label: 'En revisión', color: 'bg-sky-100 text-sky-800 border-sky-200' },
  approved: { label: 'Aprobado', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  rejected: { label: 'Rechazado', color: 'bg-rose-100 text-rose-800 border-rose-200' },
  partial: { label: 'Pago parcial', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
};

interface BadgeProps {
  label: string;
  variant?: 'status' | 'type' | 'coming-soon' | 'file-type' | 'report-type' | 'match';
  status?: string;
}

const statusColors: Record<string, string> = {
  'Active': 'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  'Closed': 'bg-gray-100 text-gray-600',
  'On Hold': 'bg-amber-100 text-amber-700',
  'Searching': 'bg-purple-100 text-purple-700',
  'Not Sent': 'bg-gray-100 text-gray-500',
  'Sent': 'bg-blue-100 text-blue-700',
  'Signed': 'bg-emerald-100 text-emerald-700',
};

const typeColors: Record<string, string> = {
  'M&A Sell-Side': 'bg-violet-100 text-violet-700',
  'Fundraise': 'bg-sky-100 text-sky-700',
  'SPAC': 'bg-orange-100 text-orange-700',
};

const fileColors: Record<string, string> = {
  'CIM': 'bg-blue-100 text-blue-700',
  'Financials': 'bg-green-100 text-green-700',
  'Presentation': 'bg-purple-100 text-purple-700',
  'Transcript': 'bg-amber-100 text-amber-700',
  'Teaser': 'bg-teal-100 text-teal-700',
};

export function Badge({ label, variant = 'status', status }: BadgeProps) {
  const key = status || label;
  let cls = 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ';

  if (variant === 'coming-soon') {
    cls += 'bg-gray-100 text-gray-500 border border-gray-200';
  } else if (variant === 'type') {
    cls += typeColors[key] || 'bg-gray-100 text-gray-600';
  } else if (variant === 'file-type') {
    cls += fileColors[key] || 'bg-gray-100 text-gray-600';
  } else if (variant === 'report-type') {
    const rc: Record<string, string> = {
      'Market Research': 'bg-indigo-100 text-indigo-700',
      'Deal Summary': 'bg-sky-100 text-sky-700',
      'Screening Memo': 'bg-amber-100 text-amber-700',
    };
    cls += rc[key] || 'bg-gray-100 text-gray-600';
  } else if (variant === 'match') {
    const score = parseInt(label);
    if (score >= 90) cls += 'bg-emerald-100 text-emerald-700';
    else if (score >= 75) cls += 'bg-blue-100 text-blue-700';
    else cls += 'bg-amber-100 text-amber-700';
  } else {
    cls += statusColors[key] || 'bg-gray-100 text-gray-600';
  }

  return <span className={cls}>{label}</span>;
}

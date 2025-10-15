interface ClickableUserNameProps {
  name: string;
  userId?: string;
  onNavigate: (userId: string) => void;
  className?: string;
}

export function ClickableUserName({ name, userId, onNavigate, className = "" }: ClickableUserNameProps) {
  // Generate userId from name if not provided
  const userIdToUse = userId || name.toLowerCase().replace(/\s+/g, '-');

  return (
    <button
      onClick={() => onNavigate(userIdToUse)}
      className={`hover:text-primary hover:underline transition-colors cursor-pointer text-left ${className}`}
    >
      {name}
    </button>
  );
}

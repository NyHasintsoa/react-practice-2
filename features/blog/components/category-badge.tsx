interface CategoryBadgeProps {
  label: string;
  color: string;
}

const CategoryBadge: React.FC<CategoryBadgeProps> = ({ label, color }) => {
  return (
    <a 
      href="#" 
      className={`badge ${color} gap-2 border-0`}
    >
      <div className="w-2 h-2 rounded-full bg-current opacity-70"></div>
      {label}
    </a>
  );
};

export default CategoryBadge;
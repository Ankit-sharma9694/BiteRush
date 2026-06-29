const Stars = ({ value }) => {
  const full = Math.round(value);
  return (
    <span className="text-mozzarella text-xs tracking-wider">
      {"★".repeat(full)}{"☆".repeat(5 - full)}
      <span className="text-flour-dim ml-1">{value}</span>
    </span>
  );
};

export default Stars;
const Badge = ({ type }) => {
  const map = {
    Veg:       "bg-emerald-500/10 text-emerald-400",
    "Non-Veg": "bg-tomato/10 text-red-400",
    Vegan:     "bg-emerald-600/10 text-emerald-300",
    paid:      "bg-mozzarella/10 text-mozzarella",
    pending:   "bg-flour/10 text-flour-dim",
    failed:    "bg-tomato/10 text-red-400",
  };
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${map[type] ?? "bg-flour/10 text-flour-dim"}`}>
      {type}
    </span>
  );
};

export default Badge;
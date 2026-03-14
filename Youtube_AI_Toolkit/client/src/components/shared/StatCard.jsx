// components/StatCard.js (or inline if preferred)
const StatCard = ({ label, value }) => {
  return (
    <div className="w-full min-h-[6rem] flex flex-col justify-center items-center px-4 py-2 bg-slate-900 rounded-xl border-2 border-slate-700 shadow-sm transition-all duration-300 ease-in-out hover:shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:border-cyan-500">
      <span className="text-sm text-cyan-300 font-bold">{label}:</span>
      <span className="text-2xl font-bold text-violet-400 mt-1">{value}</span>
    </div>
  );
};

export default StatCard;




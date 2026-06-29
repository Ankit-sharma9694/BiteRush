import Badge from "../Bage/page";
import StatCard from "../StatCard/page";

const PaymentsTab = ({ payments }) => {
  const total   = payments.reduce((s, p) => s + (p.status === "paid"    ? p.amount : 0), 0);
  const pending = payments.reduce((s, p) => s + (p.status === "pending" ? p.amount : 0), 0);
  const failed  = payments.reduce((s, p) => s + (p.status === "failed"  ? p.amount : 0), 0);

  return (
    <div>
      <div className="grid grid-cols-4 gap-3 mb-5">
        <StatCard label="Total Collected" value={`₹${total.toLocaleString("en-IN")}`}   accent="gold" />
        <StatCard label="Paid Out"        value={`₹${total.toLocaleString("en-IN")}`} />
        <StatCard label="Pending"         value={`₹${pending.toLocaleString("en-IN")}`} accent="tomato" />
        <StatCard label="Failed"          value={`₹${failed.toLocaleString("en-IN")}`} />
      </div>

      <div className="bg-char border border-flour/10 rounded-ticket overflow-hidden">
        <div className="px-4 py-3 border-b border-flour/10">
          <span className="text-sm font-semibold text-flour">Transaction History</span>
        </div>

        {payments.length === 0 ? (
          <p className="px-4 py-8 text-center text-xs text-flour-dim">No transactions yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-flour/10">
                  {["Order ID","Customer","Restaurant","Items","Amount","Status","Date"].map(h => (
                    <th key={h} className="px-3 py-2.5 text-left text-[10px] uppercase tracking-widest text-flour-dim font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payments.map((p, i) => (
                  <tr key={p.orderId ?? i} className="border-b border-flour/10 hover:bg-flour/[0.02] transition-colors">
                    <td className="px-3 py-3 font-mono text-xs text-flour-dim">{p.orderId}</td>
                    <td className="px-3 py-3 text-sm text-flour">{p.customer}</td>
                    <td className="px-3 py-3">
                      <span className="text-[10px] bg-mozzarella/8 text-mozzarella border border-mozzarella/20 rounded-full px-2 py-0.5">{p.restaurantName}</span>
                    </td>
                    <td className="px-3 py-3 text-xs text-flour-dim">{p.items} item{p.items > 1 ? "s" : ""}</td>
                    <td className="px-3 py-3 font-mono text-sm text-flour">₹{p.amount.toLocaleString("en-IN")}</td>
                    <td className="px-3 py-3"><Badge type={p.status} /></td>
                    <td className="px-3 py-3 text-xs text-flour-dim">{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentsTab;
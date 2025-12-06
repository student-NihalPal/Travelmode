import ExpenseChart from "@/components/ExpenseChart";
import { userExpenses } from "@/lib/mockData";

export default function Dashboard() {
  const totalExpense = userExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">My Travel Dashboard</h1>
      <p className="text-gray-500 mb-8">Welcome back, Vansh Sharma</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stats Card */}
        <div className="bg-primary text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-medium opacity-90">Total Trip Budget</h3>
          <p className="text-4xl font-bold mt-2">₹50,000</p>
          <div className="mt-4 text-sm opacity-80">Remaining: ₹{50000 - totalExpense}</div>
        </div>

        {/* Expense Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Expense Log</h3>
          <div className="space-y-3">
            {userExpenses.map((expense) => (
              <div key={expense.category} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: expense.color }}></span>
                  {expense.category}
                </span>
                <span className="font-medium">₹{expense.amount}</span>
              </div>
            ))}
            <div className="border-t pt-2 mt-2 flex justify-between font-bold">
              <span>Total Spent</span>
              <span>₹{totalExpense}</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <ExpenseChart />
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Recent Searches</h2>
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Destination</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">Mumbai</td>
                <td className="px-6 py-4 whitespace-nowrap">Oct 24, 2024</td>
                <td className="px-6 py-4 whitespace-nowrap"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Planned</span></td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">Jaipur</td>
                <td className="px-6 py-4 whitespace-nowrap">Sep 10, 2024</td>
                <td className="px-6 py-4 whitespace-nowrap"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Completed</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
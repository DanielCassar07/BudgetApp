import AddTransaction from "./components/AddTransaction";
import SummaryCards from "./components/SummaryCards";
import TransactionList from "./components/TransactionList";
import CategoryChart from "./components/CategoryChart";


export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-rose-50">
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <header className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">
              Budget <span className="text-indigo-600">Buddy</span>
            </h1>
            <p className="opacity-70">Track income & expenses with Redux Toolkit.</p>
          </div>
          
        </header>

        <SummaryCards />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 grid gap-6 md:grid-cols-2">
            <AddTransaction />
            <TransactionList />
          </div>
          <CategoryChart />
        </div>
      </div>
    </div>
  );
}


import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  LogOut,
  Search,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  CreditCard,
  Activity,
  type LucideIcon,
} from "lucide-react";

// --- Components ---

function Sidebar() {
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: ShoppingCart, label: "Orders", active: false },
    { icon: Users, label: "Customers", active: false },
    { icon: BarChart3, label: "Analytics", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-slate-200 bg-white/80 px-4 py-6 backdrop-blur-xl transition-transform dark:border-slate-800 dark:bg-slate-950/80 lg:flex">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-indigo-200/50">
          <span className="text-lg font-bold text-white">N</span>
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          NexusUI
        </span>
      </div>

      <nav className="flex-1 space-y-1.5">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              item.active
                ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900/50 dark:hover:text-slate-50"
            }`}
          >
            <item.icon
              className={`h-5 w-5 ${item.active ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"}`}
            />
            {item.label}
          </a>
        ))}
      </nav>

      <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition-all hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400">
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/50 px-8 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/50">
      <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
        Overview
      </h1>

      <div className="flex items-center gap-6">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="h-10 w-64 rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-slate-900/50 dark:text-white dark:focus:border-indigo-400"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="relative text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
            <Bell className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-red-500"></span>
          </button>
          <div className="h-9 w-9 cursor-pointer rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-sm ring-2 ring-white dark:ring-slate-950" />
        </div>
      </div>
    </header>
  );
}

function StatCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: LucideIcon;
}) {
  const isUp = trend === "up";
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900">
          <Icon className="h-5 w-5 text-slate-600 dark:text-slate-300" />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
          {value}
        </h3>
        <div className="mt-2 flex items-center text-sm">
          <span
            className={`flex items-center font-medium ${isUp ? "text-emerald-500" : "text-rose-500"}`}
          >
            {isUp ? (
              <ArrowUpRight className="mr-1 h-4 w-4" />
            ) : (
              <ArrowDownRight className="mr-1 h-4 w-4" />
            )}
            {change}
          </span>
          <span className="ml-2 text-slate-500 dark:text-slate-400">
            vs last month
          </span>
        </div>
      </div>
    </div>
  );
}

// --- Main Page Component ---

export default function DashboardPage() {
  const recentSales = [
    {
      name: "Olivia Martin",
      email: "olivia.martin@email.com",
      amount: "+$1,999.00",
      initials: "OM",
    },
    {
      name: "Jackson Lee",
      email: "jackson.lee@email.com",
      amount: "+$39.00",
      initials: "JL",
    },
    {
      name: "Isabella Nguyen",
      email: "isabella.nguyen@email.com",
      amount: "+$299.00",
      initials: "IN",
    },
    {
      name: "William Kim",
      email: "will@email.com",
      amount: "+$99.00",
      initials: "WK",
    },
    {
      name: "Sofia Davis",
      email: "sofia.davis@email.com",
      amount: "+$39.00",
      initials: "SD",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar />

      <main className="lg:pl-64">
        <Header />

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Revenue"
              value="$45,231.89"
              change="20.1%"
              trend="up"
              icon={DollarSign}
            />
            <StatCard
              title="Subscriptions"
              value="+2,350"
              change="18.1%"
              trend="up"
              icon={Users}
            />
            <StatCard
              title="Sales"
              value="+12,234"
              change="19%"
              trend="up"
              icon={CreditCard}
            />
            <StatCard
              title="Active Now"
              value="+573"
              change="4.2%"
              trend="down"
              icon={Activity}
            />
          </div>

          {/* Charts & Lists Section */}
          <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-7">
            {/* Main Chart Area Placeholder */}
            <div className="col-span-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 xl:col-span-4">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Overview
              </h2>
              <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
                Monthly revenue overview
              </p>
              <div className="flex h-[300px] w-full items-center justify-center rounded-xl border-2 border-dashed border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
                <span className="text-sm italic text-slate-400">
                  Chart Component (e.g. Recharts) goes here
                </span>
              </div>
            </div>

            {/* Recent Activity List */}
            <div className="col-span-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 xl:col-span-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Recent Sales
              </h2>
              <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
                You made 265 sales this month.
              </p>

              <div className="space-y-6">
                {recentSales.map((sale, i) => (
                  <div
                    key={sale.email}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-900 dark:bg-slate-800 dark:text-white">
                        {sale.initials}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {sale.name}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {sale.email}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {sale.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

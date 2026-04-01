// Mock data for Finance Dashboard


export const balanceOverTime = [
  { month: "Jan", balance: 32000, income: 8500, expenses: 5200 },
  { month: "Feb", balance: 34200, income: 9200, expenses: 4800 },
  { month: "Mar", balance: 31800, income: 7800, expenses: 6100 },
  { month: "Apr", balance: 36500, income: 10500, expenses: 5700 },
  { month: "May", balance: 39200, income: 11200, expenses: 4900 },
  { month: "Jun", balance: 37800, income: 9800, expenses: 6300 },
  { month: "Jul", balance: 41500, income: 12000, expenses: 5100 },
  { month: "Aug", balance: 43200, income: 11800, expenses: 5600 },
  { month: "Sep", balance: 45800, income: 13200, expenses: 4800 },
  { month: "Oct", balance: 44100, income: 10200, expenses: 6900 },
  { month: "Nov", balance: 46300, income: 12500, expenses: 5400 },
  { month: "Dec", balance: 48562, income: 12840, expenses: 6320 },
];

export const spendingByCategory = [
  { name: "Housing", value: 1850, color: "#3b82f6", percentage: 29.3 },
  { name: "Food & Dining", value: 1240, color: "#10b981", percentage: 19.6 },
  { name: "Transport", value: 890, color: "#f59e0b", percentage: 14.1 },
  { name: "Entertainment", value: 680, color: "#8b5cf6", percentage: 10.8 },
  { name: "Shopping", value: 620, color: "#ef4444", percentage: 9.8 },
  { name: "Utilities", value: 540, color: "#06b6d4", percentage: 8.5 },
  { name: "Healthcare", value: 310, color: "#ec4899", percentage: 4.9 },
  { name: "Other", value: 190, color: "#64748b", percentage: 3.0 },
];

export const recentTransactions = [
  {
    id: 1,
    name: "Netflix Subscription",
    category: "Entertainment",
    amount: -15.99,
    date: "2026-03-30",
    icon: "tv",
    status: "completed",
  },
  {
    id: 2,
    name: "Salary Deposit",
    category: "Income",
    amount: 5200.0,
    date: "2026-03-28",
    icon: "briefcase",
    status: "completed",
  },
  {
    id: 3,
    name: "Grocery Store",
    category: "Food & Dining",
    amount: -89.45,
    date: "2026-03-27",
    icon: "shopping-cart",
    status: "completed",
  },
  {
    id: 4,
    name: "Uber Ride",
    category: "Transport",
    amount: -24.5,
    date: "2026-03-26",
    icon: "car",
    status: "completed",
  },
  {
    id: 5,
    name: "Freelance Payment",
    category: "Income",
    amount: 1500.0,
    date: "2026-03-25",
    icon: "laptop",
    status: "pending",
  },
  {
    id: 6,
    name: "Electric Bill",
    category: "Utilities",
    amount: -142.0,
    date: "2026-03-24",
    icon: "zap",
    status: "completed",
  },
  {
    id: 7,
    name: "Amazon Purchase",
    category: "Shopping",
    amount: -67.99,
    date: "2026-03-23",
    icon: "package",
    status: "completed",
  },
  {
    id: 8,
    name: "Coffee Shop",
    category: "Food & Dining",
    amount: -5.75,
    date: "2026-03-22",
    icon: "coffee",
    status: "completed",
  },
];

export const userProfile = {
  name: "Hemant Patil",
  email: "hemantpatil9754@gmail.com",
  avatar: "HP",
  role: "personal",
  roles: [
    { id: "personal", label: "Personal" },
    { id: "business", label: "Business" },
    { id: "investment", label: "Investment" },
  ],
};

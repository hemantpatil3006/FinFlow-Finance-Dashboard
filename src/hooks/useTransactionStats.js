import { useMemo } from "react";
import { useSelector } from "react-redux";

/**
 * Memoized transaction statistics for the Insights page.
 * Returns derived analytics without re-computing on every render.
 */
export function useTransactionStats() {
  const items = useSelector((s) => s.transactions.items);

  return useMemo(() => {
    if (!items.length) return null;

    const income   = items.filter((t) => t.type === "income");
    const expenses = items.filter((t) => t.type === "expense");

    const totalIncome   = income.reduce((s, t) => s + t.amount, 0);
    const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
    const netSavings    = Math.max(0, totalIncome - totalExpenses);
    const savingsRate   = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

    // Category breakdown
    const byCategory = {};
    expenses.forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });
    const categoryList = Object.entries(byCategory)
      .map(([name, total]) => ({ name, total, pct: totalExpenses > 0 ? (total / totalExpenses) * 100 : 0 }))
      .sort((a, b) => b.total - a.total);

    const topCategory = categoryList[0] ?? { name: "N/A", total: 0, pct: 0 };

    // Monthly breakdown
    const byMonth = {};
    items.forEach((t) => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      if (!byMonth[key]) byMonth[key] = { income: 0, expenses: 0 };
      if (t.type === "income")  byMonth[key].income   += t.amount;
      if (t.type === "expense") byMonth[key].expenses += t.amount;
    });

    const months = Object.entries(byMonth)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => {
        const [year, mo] = k.split("-");
        const label = new Date(+year, +mo - 1).toLocaleDateString("en-US", { month: "short", year: "2-digit" });
        return { key: k, label, ...v, net: v.income - v.expenses };
      });

    const sortedMonths = [...months].sort((a, b) => b.key.localeCompare(a.key));
    const currentMonth  = sortedMonths[0];
    const previousMonth = sortedMonths[1];
    const monthDelta    = currentMonth && previousMonth
      ? ((currentMonth.expenses - previousMonth.expenses) / (previousMonth.expenses || 1)) * 100
      : 0;

    // Financial health score (0-100)
    let score = 0;
    if (savingsRate >= 20)        score += 40;
    else if (savingsRate >= 10)  score += 25;
    else if (savingsRate > 0)    score += 10;
    if (categoryList.length >= 3) score += 20;  // diversified spending
    if (totalIncome > totalExpenses) score += 30; // net positive
    if (income.length >= 2)       score += 10;   // multiple income sources
    score = Math.min(100, score);

    // Trend: last 6 months expenses
    const last6 = months.slice(-6);

    // Smart insights (auto-generated)
    const insights = [];
    if (topCategory.pct > 25)
      insights.push({ type: "warning", text: `${topCategory.name} is your top expense at ${topCategory.pct.toFixed(1)}% of spending. Consider setting a budget.` });
    if (savingsRate >= 20)
      insights.push({ type: "positive", text: `Great job! You're saving ${savingsRate.toFixed(1)}% of your income — above the recommended 20%.` });
    else if (savingsRate > 0)
      insights.push({ type: "info", text: `Your savings rate is ${savingsRate.toFixed(1)}%. Try to reach 20% for long-term financial health.` });
    if (monthDelta > 10)
      insights.push({ type: "warning", text: `Your spending increased by ${Math.abs(monthDelta).toFixed(1)}% compared to last month.` });
    else if (monthDelta < -10)
      insights.push({ type: "positive", text: `You reduced spending by ${Math.abs(monthDelta).toFixed(1)}% vs last month — great discipline!` });
    if (income.length > 1)
      insights.push({ type: "positive", text: `You have ${income.length} income transactions — diversified income reduces financial risk.` });
    if (insights.length === 0)
      insights.push({ type: "info", text: "Add more transactions to unlock personalized financial insights." });

    return {
      totalIncome,
      totalExpenses,
      netSavings,
      savingsRate,
      topCategory,
      categoryList,
      months,
      last6,
      currentMonth,
      previousMonth,
      monthDelta,
      score,
      insights,
    };
  }, [items]);
}

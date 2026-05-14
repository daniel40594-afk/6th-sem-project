import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import './CategoryBreakdown.css';

const COLORS = ['#5bc0de', '#d9534f', '#8cc63f', '#777777', '#f58220', '#93278f', '#00a99d'];

const CategoryBreakdown = ({ transactions }) => {
    const { categoryData, totals, minDate, maxDate } = useMemo(() => {
        const expenses = transactions.filter(t => Number(t.expense) > 0);
        
        let minD = null;
        let maxD = null;
        
        const catMap = expenses.reduce((acc, curr) => {
            const date = new Date(curr.date);
            if (!isNaN(date.getTime())) {
                if (!minD || date < minD) minD = date;
                if (!maxD || date > maxD) maxD = date;
            }

            if (!acc[curr.category]) {
                // Generate deterministic mock counts based on category name
                const hash = str => Array.from(str).reduce((s, c) => Math.imul(31, s) + c.charCodeAt(0) | 0, 0);
                const userCount = (Math.abs(hash(curr.category)) % 4) + 1;
                const customerCount = (Math.abs(hash(curr.category + "c")) % 4) + 1;
                
                acc[curr.category] = {
                    name: curr.category,
                    amount: 0,
                    expenseCount: 0,
                    userCount,
                    customerCount
                };
            }
            acc[curr.category].amount += Number(curr.expense);
            acc[curr.category].expenseCount += 1;
            return acc;
        }, {});

        const dataList = Object.values(catMap).map(cat => ({
            ...cat,
            taxAmount: cat.amount * 0.08
        })).sort((a, b) => b.amount - a.amount);

        const totals = dataList.reduce((acc, curr) => {
            acc.expenseCount += curr.expenseCount;
            acc.userCount += curr.userCount;
            acc.customerCount += curr.customerCount;
            acc.taxAmount += curr.taxAmount;
            acc.amount += curr.amount;
            return acc;
        }, { expenseCount: 0, userCount: 0, customerCount: 0, taxAmount: 0, amount: 0 });

        return { categoryData: dataList, totals, minDate: minD, maxDate: maxD };
    }, [transactions]);

    const formatDate = (date) => {
        if (!date || isNaN(date.getTime())) return '';
        return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' ');
    };

    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 1.15;
        const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
        const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
        return (
            <text x={x} y={y} fill="#555" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize="12">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };

    return (
        <div className="category-breakdown-wrapper glass-card">
            <div className="cb-header">
                <div className="cb-header-left">
                    <h2>Expenses by Category</h2>
                    {categoryData.length > 0 && minDate && maxDate && (
                        <span className="cb-date-range">
                            (From {formatDate(minDate)} to {formatDate(maxDate)})
                        </span>
                    )}
                </div>
                <div className="cb-header-right">
                    <span>Base Currency - United States Dollar (USD)</span>
                </div>
            </div>

            {categoryData.length === 0 ? (
                <p className="no-data">No expenses to display.</p>
            ) : (
                <>
                    <div className="cb-charts-section">
                        <div className="cb-chart-container">
                            <div className="cb-pie-area">
                                <ResponsiveContainer width="100%" height={250}>
                                    <PieChart>
                                        <Pie
                                            data={categoryData}
                                            dataKey="amount"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={90}
                                            label={renderCustomizedLabel}
                                            labelLine={false}
                                        >
                                            {categoryData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="cb-legend-area">
                                <h4>by Amount</h4>
                                <ul className="cb-legend-list">
                                    {categoryData.map((entry, index) => (
                                        <li key={entry.name}>
                                            <span className="color-box" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                                            {entry.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="cb-chart-container">
                            <div className="cb-pie-area">
                                <ResponsiveContainer width="100%" height={250}>
                                    <PieChart>
                                        <Pie
                                            data={categoryData}
                                            dataKey="expenseCount"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={90}
                                            label={renderCustomizedLabel}
                                            labelLine={false}
                                        >
                                            {categoryData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => `${value} expenses`} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="cb-legend-area">
                                <h4>by Expense Count</h4>
                                <ul className="cb-legend-list">
                                    {categoryData.map((entry, index) => (
                                        <li key={entry.name}>
                                            <span className="color-box" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                                            {entry.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="cb-table-container">
                        <table className="cb-table">
                            <thead>
                                <tr>
                                    <th className="text-left">CATEGORY NAME</th>
                                    <th className="text-right">EXPENSE COUNT</th>
                                    <th className="text-right">USER COUNT</th>
                                    <th className="text-right">CUSTOMER COUNT</th>
                                    <th className="text-right">TAX AMOUNT</th>
                                    <th className="text-right">AMOUNT</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categoryData.map(cat => (
                                    <tr key={cat.name}>
                                        <td className="text-left text-blue">{cat.name}</td>
                                        <td className="text-right">{cat.expenseCount}</td>
                                        <td className="text-right">{cat.userCount}</td>
                                        <td className="text-right">{cat.customerCount}</td>
                                        <td className="text-right">{cat.taxAmount.toFixed(2)}</td>
                                        <td className="text-right">{cat.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td className="text-left font-bold">Total</td>
                                    <td className="text-right font-bold">{totals.expenseCount}</td>
                                    <td className="text-right font-bold">{totals.userCount}</td>
                                    <td className="text-right font-bold">{totals.customerCount}</td>
                                    <td className="text-right font-bold">{totals.taxAmount.toFixed(2)}</td>
                                    <td className="text-right font-bold">{totals.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
};

export default CategoryBreakdown;

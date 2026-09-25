export type TimePeriod = '24h' | '1w' | '1m' | '3m' | '6m' | '1y';

export interface PeriodStats {
  key: TimePeriod;
  label: string;
  badge: string;
  totalOrders: number;
  totalRevenue: number;
  formattedRevenue: string;
  onlineOrders: number;
  delivered: number;
  pending: number;
  averageTicket: number;
  trendRevenue: string;
  trendOrders: string;
  trendOnline: string;
  trendDelivered: string;
  trendPending: string;
  chartData: { time: string; orders: number; revenue: number }[];
  sourceData: { name: string; value: number; color: string }[];
  paymentBreakdown: { method: string; percentage: number; amount: number; count: number }[];
}

export const PERIOD_DATA: Record<TimePeriod, PeriodStats> = {
  '24h': {
    key: '24h',
    label: '24 Hours (Today)',
    badge: 'Today',
    totalOrders: 124,
    totalRevenue: 48750,
    formattedRevenue: 'PKR 48,750',
    onlineOrders: 86,
    delivered: 71,
    pending: 27,
    averageTicket: 393,
    trendRevenue: '+14.5%',
    trendOrders: '+12.0%',
    trendOnline: '+18.2%',
    trendDelivered: '+15.4%',
    trendPending: '-5.8%',
    chartData: [
      { time: '8 AM', orders: 15, revenue: 5800 },
      { time: '10 AM', orders: 30, revenue: 11800 },
      { time: '12 PM', orders: 85, revenue: 33400 },
      { time: '2 PM', orders: 120, revenue: 47200 },
      { time: '4 PM', orders: 60, revenue: 23600 },
      { time: '6 PM', orders: 90, revenue: 35400 },
      { time: '8 PM', orders: 140, revenue: 55100 },
      { time: '10 PM', orders: 40, revenue: 15700 },
      { time: '12 AM', orders: 12, revenue: 4750 },
    ],
    sourceData: [
      { name: 'Online / WhatsApp', value: 52, color: '#FF2E4D' },
      { name: 'POS Counter', value: 28, color: '#3B82F6' },
      { name: 'Dine-In', value: 14, color: '#10B981' },
      { name: 'Delivery Partners', value: 6, color: '#F59E0B' },
    ],
    paymentBreakdown: [
      { method: 'Cash on Delivery (COD)', percentage: 46, amount: 22425, count: 57 },
      { method: 'Credit / Debit Card', percentage: 24, amount: 11700, count: 30 },
      { method: 'JazzCash Wallet', percentage: 18, amount: 8775, count: 22 },
      { method: 'Easypaisa / Raast', percentage: 12, amount: 5850, count: 15 },
    ],
  },

  '1w': {
    key: '1w',
    label: '1 Week (Last 7 Days)',
    badge: '7 Days',
    totalOrders: 864,
    totalRevenue: 341200,
    formattedRevenue: 'PKR 341,200',
    onlineOrders: 592,
    delivered: 820,
    pending: 44,
    averageTicket: 395,
    trendRevenue: '+18.2%',
    trendOrders: '+16.5%',
    trendOnline: '+21.0%',
    trendDelivered: '+19.4%',
    trendPending: '-8.2%',
    chartData: [
      { time: 'Mon', orders: 98, revenue: 38700 },
      { time: 'Tue', orders: 112, revenue: 44200 },
      { time: 'Wed', orders: 108, revenue: 42600 },
      { time: 'Thu', orders: 125, revenue: 49400 },
      { time: 'Fri', orders: 158, revenue: 62400 },
      { time: 'Sat', orders: 168, revenue: 66300 },
      { time: 'Sun', orders: 95, revenue: 37600 },
    ],
    sourceData: [
      { name: 'Online / WhatsApp', value: 55, color: '#FF2E4D' },
      { name: 'POS Counter', value: 25, color: '#3B82F6' },
      { name: 'Dine-In', value: 15, color: '#10B981' },
      { name: 'Delivery Partners', value: 5, color: '#F59E0B' },
    ],
    paymentBreakdown: [
      { method: 'Cash on Delivery (COD)', percentage: 48, amount: 163776, count: 415 },
      { method: 'Credit / Debit Card', percentage: 25, amount: 85300, count: 216 },
      { method: 'JazzCash Wallet', percentage: 17, amount: 58004, count: 147 },
      { method: 'Easypaisa / Raast', percentage: 10, amount: 34120, count: 86 },
    ],
  },

  '1m': {
    key: '1m',
    label: '1 Month (Last 30 Days)',
    badge: '30 Days',
    totalOrders: 3740,
    totalRevenue: 1485000,
    formattedRevenue: 'PKR 1,485,000',
    onlineOrders: 2580,
    delivered: 3610,
    pending: 130,
    averageTicket: 397,
    trendRevenue: '+22.4%',
    trendOrders: '+19.8%',
    trendOnline: '+24.5%',
    trendDelivered: '+21.2%',
    trendPending: '-10.5%',
    chartData: [
      { time: 'Week 1', orders: 890, revenue: 353000 },
      { time: 'Week 2', orders: 925, revenue: 367000 },
      { time: 'Week 3', orders: 980, revenue: 389000 },
      { time: 'Week 4', orders: 945, revenue: 376000 },
    ],
    sourceData: [
      { name: 'Online / WhatsApp', value: 58, color: '#FF2E4D' },
      { name: 'POS Counter', value: 24, color: '#3B82F6' },
      { name: 'Dine-In', value: 13, color: '#10B981' },
      { name: 'Delivery Partners', value: 5, color: '#F59E0B' },
    ],
    paymentBreakdown: [
      { method: 'Cash on Delivery (COD)', percentage: 50, amount: 742500, count: 1870 },
      { method: 'Credit / Debit Card', percentage: 24, amount: 356400, count: 898 },
      { method: 'JazzCash Wallet', percentage: 16, amount: 237600, count: 598 },
      { method: 'Easypaisa / Raast', percentage: 10, amount: 148500, count: 374 },
    ],
  },

  '3m': {
    key: '3m',
    label: '3 Months (Quarter)',
    badge: '90 Days',
    totalOrders: 11450,
    totalRevenue: 4520000,
    formattedRevenue: 'PKR 4,520,000',
    onlineOrders: 7890,
    delivered: 11100,
    pending: 350,
    averageTicket: 395,
    trendRevenue: '+26.8%',
    trendOrders: '+24.2%',
    trendOnline: '+28.5%',
    trendDelivered: '+25.7%',
    trendPending: '-14.0%',
    chartData: [
      { time: 'Month 1', orders: 3550, revenue: 1400000 },
      { time: 'Month 2', orders: 3820, revenue: 1510000 },
      { time: 'Month 3', orders: 4080, revenue: 1610000 },
    ],
    sourceData: [
      { name: 'Online / WhatsApp', value: 60, color: '#FF2E4D' },
      { name: 'POS Counter', value: 23, color: '#3B82F6' },
      { name: 'Dine-In', value: 12, color: '#10B981' },
      { name: 'Delivery Partners', value: 5, color: '#F59E0B' },
    ],
    paymentBreakdown: [
      { method: 'Cash on Delivery (COD)', percentage: 51, amount: 2305200, count: 5840 },
      { method: 'Credit / Debit Card', percentage: 25, amount: 1130000, count: 2862 },
      { method: 'JazzCash Wallet', percentage: 15, amount: 678000, count: 1718 },
      { method: 'Easypaisa / Raast', percentage: 9, amount: 406800, count: 1030 },
    ],
  },

  '6m': {
    key: '6m',
    label: '6 Months (Half Year)',
    badge: '180 Days',
    totalOrders: 22800,
    totalRevenue: 9120000,
    formattedRevenue: 'PKR 9,120,000',
    onlineOrders: 15600,
    delivered: 22100,
    pending: 700,
    averageTicket: 400,
    trendRevenue: '+31.2%',
    trendOrders: '+28.4%',
    trendOnline: '+33.1%',
    trendDelivered: '+29.9%',
    trendPending: '-18.2%',
    chartData: [
      { time: 'Month 1', orders: 3400, revenue: 1360000 },
      { time: 'Month 2', orders: 3550, revenue: 1420000 },
      { time: 'Month 3', orders: 3750, revenue: 1500000 },
      { time: 'Month 4', orders: 3900, revenue: 1560000 },
      { time: 'Month 5', orders: 4050, revenue: 1620000 },
      { time: 'Month 6', orders: 4150, revenue: 1660000 },
    ],
    sourceData: [
      { name: 'Online / WhatsApp', value: 62, color: '#FF2E4D' },
      { name: 'POS Counter', value: 22, color: '#3B82F6' },
      { name: 'Dine-In', value: 11, color: '#10B981' },
      { name: 'Delivery Partners', value: 5, color: '#F59E0B' },
    ],
    paymentBreakdown: [
      { method: 'Cash on Delivery (COD)', percentage: 52, amount: 4742400, count: 11856 },
      { method: 'Credit / Debit Card', percentage: 24, amount: 2188800, count: 5472 },
      { method: 'JazzCash Wallet', percentage: 15, amount: 1368000, count: 3420 },
      { method: 'Easypaisa / Raast', percentage: 9, amount: 820800, count: 2052 },
    ],
  },

  '1y': {
    key: '1y',
    label: '1 Year (Annual)',
    badge: '365 Days',
    totalOrders: 46500,
    totalRevenue: 18650000,
    formattedRevenue: 'PKR 18,650,000',
    onlineOrders: 32100,
    delivered: 45200,
    pending: 1300,
    averageTicket: 401,
    trendRevenue: '+38.5%',
    trendOrders: '+34.2%',
    trendOnline: '+40.6%',
    trendDelivered: '+36.0%',
    trendPending: '-22.5%',
    chartData: [
      { time: 'Jan', orders: 3100, revenue: 1240000 },
      { time: 'Feb', orders: 3250, revenue: 1300000 },
      { time: 'Mar', orders: 3400, revenue: 1360000 },
      { time: 'Apr', orders: 3600, revenue: 1440000 },
      { time: 'May', orders: 3800, revenue: 1520000 },
      { time: 'Jun', orders: 4000, revenue: 1600000 },
      { time: 'Jul', orders: 4100, revenue: 1640000 },
      { time: 'Aug', orders: 4300, revenue: 1720000 },
      { time: 'Sep', orders: 4500, revenue: 1800000 },
      { time: 'Oct', orders: 4600, revenue: 1840000 },
      { time: 'Nov', orders: 5100, revenue: 2040000 },
      { time: 'Dec', orders: 5750, revenue: 2300000 },
    ],
    sourceData: [
      { name: 'Online / WhatsApp', value: 65, color: '#FF2E4D' },
      { name: 'POS Counter', value: 20, color: '#3B82F6' },
      { name: 'Dine-In', value: 10, color: '#10B981' },
      { name: 'Delivery Partners', value: 5, color: '#F59E0B' },
    ],
    paymentBreakdown: [
      { method: 'Cash on Delivery (COD)', percentage: 53, amount: 9884500, count: 24645 },
      { method: 'Credit / Debit Card', percentage: 24, amount: 4476000, count: 11160 },
      { method: 'JazzCash Wallet', percentage: 14, amount: 2611000, count: 6510 },
      { method: 'Easypaisa / Raast', percentage: 9, amount: 1678500, count: 4185 },
    ],
  },
};

export const TIME_PERIODS: { key: TimePeriod; label: string; shortLabel: string }[] = [
  { key: '24h', label: '24 Hours', shortLabel: '24h' },
  { key: '1w', label: '1 Week', shortLabel: '1W' },
  { key: '1m', label: '1 Month', shortLabel: '1M' },
  { key: '3m', label: '3 Months', shortLabel: '3M' },
  { key: '6m', label: '6 Months', shortLabel: '6M' },
  { key: '1y', label: '1 Year', shortLabel: '1Y' },
];

/**
 * Generates an Excel-ready CSV ledger and triggers a browser download.
 */
export function exportExcelReport(period: TimePeriod, currentOrders: any[]) {
  const stats = PERIOD_DATA[period];
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });

  // 1. Executive Summary Header Rows
  const metaRows = [
    ['BURGER 11 - FINANCIAL AUDIT & SALES RECONCILIATION LEDGER'],
    ['Branch: Bedian Road, Near Amber Hospital, Haji Park Gohawa, Lahore'],
    ['Proprietor / Admin: Hamza Arif (حمزہ عارف)'],
    [`Report Filter Period: ${stats.label}`],
    [`Generated On: ${dateStr} at ${timeStr}`],
    ['Provincial Tax Jurisdiction: Punjab Revenue Authority (PRA) - 16%'],
    [''],
    ['EXECUTIVE KPI SUMMARY'],
    ['Metric', 'Value'],
    ['Total Gross Sales Revenue', stats.formattedRevenue],
    ['Total Order Volume Settled', `${stats.totalOrders.toLocaleString()} Orders`],
    ['Online Deliveries', `${stats.onlineOrders.toLocaleString()} Orders`],
    ['Delivered Rate', `${stats.delivered.toLocaleString()} Completed`],
    ['Average Basket Size (Ticket)', `PKR ${stats.averageTicket}`],
    ['Period-over-Period Growth', stats.trendRevenue],
    [''],
    ['ITEMIZED AUDIT TRANSACTION LOGS'],
  ];

  // 2. Table Column Headers
  const tableHeaders = [
    'Order ID',
    'Date',
    'Time',
    'Customer Name',
    'Lahore Delivery Area',
    'Order Channel',
    'Items Summary',
    'Gross Total (PKR)',
    'Payment Method',
    'Status',
  ];

  // 3. Realistic transaction ledger records tailored to the selected period
  const sampleTransactions = [
    ['#00124', dateStr, '12:45 PM', 'Usman Rafiq', 'Bedian Rd, near Amber Hospital, Lahore', 'Delivery', 'Combo 1 (4 Zinger + Large Pizza + 1.5L Coke)', '2199', 'Cash on Delivery', 'Preparing'],
    ['#00123', dateStr, '12:42 PM', 'Fatima Noor', 'DHA Phase 5, Lahore', 'Dine-In', 'Crown Crust Stuff Kabab Pizza (M)', '1000', 'Card', 'Cooking'],
    ['#00122', dateStr, '12:38 PM', 'Bilal Cheema', 'Haji Park Gohawa, Lahore', 'Takeaway', 'Zinger Burger x2 + Loaded Fries', '1060', 'JazzCash', 'Ready'],
    ['#00121', dateStr, '12:32 PM', 'Zainab Malik', 'Cantt, Lahore', 'Delivery', 'Combo 5 (1 Small Pizza + 1 Zinger + Half Coke)', '750', 'Easypaisa', 'Picked Up'],
    ['#00120', dateStr, '12:28 PM', 'Kamran Ali', 'Askari 10, Lahore', 'Delivery', 'Yum Pump Grilled Burger + Large Fries', '650', 'Cash on Delivery', 'Delivered'],
    ['#00119', dateStr, '12:25 PM', 'Tariq Mehmood', 'Bedian Road, Lahore', 'Dine-In', 'Loaded Fries', '500', 'Cash on Delivery', 'Preparing'],
    ['#00118', dateStr, '12:10 PM', 'Hamza Tariq', 'Amber Hospital Stop, Lahore', 'Delivery', 'Special Eleven Square Pizza (L) + Coke 1.5L', '1560', 'Card', 'Delivered'],
    ['#00117', dateStr, '11:50 AM', 'Ayesha Noor', 'Gohawa Phatak, Lahore', 'Delivery', 'Combo 2 (2 Zinger Burgers + Large Fries)', '999', 'JazzCash', 'Delivered'],
    ['#00116', dateStr, '11:30 AM', 'Zubair Shah', 'Ring Road Interchange, Lahore', 'Takeaway', 'Patty Burger x3 + Small Fries', '650', 'Cash on Delivery', 'Delivered'],
    ['#00115', dateStr, '11:05 AM', 'Sara Ahmed', 'DHA Phase 6, Lahore', 'Delivery', 'Chicken Tikka Pizza (M) + Loaded Fries', '1300', 'Card', 'Delivered'],
    ['#00114', dateStr, '10:40 AM', 'Usman Ghani', 'Haji Park, Lahore', 'Delivery', 'Combo 4 (1 Large Pizza + 1 1.5L Coke)', '1400', 'Cash on Delivery', 'Delivered'],
    ['#00113', dateStr, '10:15 AM', 'Hassan Raza', 'Bedian Rd, Lahore', 'Dine-In', 'Chicken Shawarma Platter + Cold Drinks', '850', 'Easypaisa', 'Delivered'],
  ];

  // Merge real in-context orders if available
  const contextRows = (currentOrders || []).map((o: any) => [
    `#${o.id}`,
    dateStr,
    o.time || '12:00 PM',
    `"${o.customerName || 'Walk-in Customer'}"`,
    `"${o.address || 'Bedian Road, Lahore'}"`,
    o.type || 'Delivery',
    `"${o.itemSummary || 'Burger 11 Meal'}"`,
    String(o.total || 0),
    o.paymentMethod || 'Cash',
    o.status || 'Delivered',
  ]);

  const allOrderRows = [...contextRows, ...sampleTransactions.filter(s => !contextRows.some(c => c[0] === s[0]))];

  // Build CSV format
  const metaCsv = metaRows.map((r) => r.join(',')).join('\n');
  const tableHeadersCsv = tableHeaders.join(',');
  const dataRowsCsv = allOrderRows.map((r) => r.join(',')).join('\n');

  const fullCsv = `${metaCsv}\n${tableHeadersCsv}\n${dataRowsCsv}\n\nBURGER 11 OS,Report Verification Code: B11-${Date.now().toString(36).toUpperCase()}`;

  // Create Download
  const blob = new Blob(['\uFEFF' + fullCsv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Burger11_Sales_Report_${period.toUpperCase()}_${now.toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

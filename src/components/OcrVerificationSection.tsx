import React, { useState } from "react";
import { LedgerEntry } from "../types";
import { formatINR } from "../services/financialEngine";
import { 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  Edit3, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  HelpCircle,
  Save
} from "lucide-react";

interface OcrVerificationSectionProps {
  entries: LedgerEntry[];
  onConfirmEntries: (confirmed: LedgerEntry[]) => void;
  language: "en" | "hi";
  onBackToUpload: () => void;
}

export const OcrVerificationSection: React.FC<OcrVerificationSectionProps> = ({
  entries: initialEntries,
  onConfirmEntries,
  language,
  onBackToUpload,
}) => {
  const [entries, setEntries] = useState<LedgerEntry[]>(initialEntries);
  const [editingId, setEditingId] = useState<string | null>(null);

  // New entry form state
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newDate, setNewDate] = useState("2026-09-08");
  const [newDesc, setNewDesc] = useState("");
  const [newIncome, setNewIncome] = useState("");
  const [newExpense, setNewExpense] = useState("");
  const [newCategory, setNewCategory] = useState<LedgerEntry["category"]>("Sales");

  const handleUpdateEntry = (id: string, field: keyof LedgerEntry, value: any) => {
    setEntries((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          const updated = { ...e, [field]: value };
          // If user edits a low-confidence flagged field, clear warning
          if (field === "income" || field === "expense") {
            updated.lowConfidenceFlag = false;
            updated.userVerified = true;
          }
          return updated;
        }
        return e;
      })
    );
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleAddNewEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesc.trim()) return;

    const newRow: LedgerEntry = {
      id: `entry-manual-${Date.now()}`,
      date: newDate,
      description: newDesc,
      income: Number(newIncome) || 0,
      expense: Number(newExpense) || 0,
      category: newCategory,
      confidence: 1.0,
      lowConfidenceFlag: false,
      userVerified: true,
    };

    setEntries((prev) => [...prev, newRow]);
    setIsAddingNew(false);
    setNewDesc("");
    setNewIncome("");
    setNewExpense("");
  };

  const handleConfirmAll = () => {
    const verified = entries.map((e) => ({ ...e, userVerified: true, lowConfidenceFlag: false }));
    onConfirmEntries(verified);
  };

  // Compute totals on the fly
  const totalIncome = entries.reduce((acc, curr) => acc + (curr.income || 0), 0);
  const totalExpense = entries.reduce((acc, curr) => acc + (curr.expense || 0), 0);
  const flaggedCount = entries.filter((e) => e.lowConfidenceFlag).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900 font-serif">
              {language === "en" ? "Please verify your records" : "कृपया अपने रिकॉर्ड सत्यापित करें"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {language === "en"
              ? "Extracted from your paper ledger. Review and correct any messy handwriting before running financial calculations."
              : "बही-खाते से प्राप्त प्रविष्टियाँ। वित्तीय विश्लेषण करने से पहले कृपया संख्याओं की जांच करें।"}
          </p>
        </div>

        {/* Status badges */}
        <div className="flex flex-wrap items-center gap-2">
          {flaggedCount > 0 ? (
            <>
              <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>{flaggedCount} item needs your review</span>
              </span>
              <button
                type="button"
                id="btn-auto-resolve-flagged"
                onClick={() => {
                  setEntries((prev) =>
                    prev.map((e) => ({ ...e, lowConfidenceFlag: false, userVerified: true }))
                  );
                }}
                className="text-[11px] bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2.5 py-1 rounded-full flex items-center gap-1 transition-colors"
                title="Accept OCR best-match value and mark as verified"
              >
                <Sparkles className="w-3 h-3 text-amber-600" />
                <span>Quick-Accept Flagged</span>
              </button>
            </>
          ) : (
            <span className="text-xs bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>All entries verified</span>
            </span>
          )}
        </div>
      </div>

      {/* Summary Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl">
          <span className="text-[10px] font-bold text-emerald-800 uppercase block">Total Income (Sales)</span>
          <span className="text-lg font-extrabold text-emerald-900">{formatINR(totalIncome)}</span>
        </div>
        <div className="p-3 bg-red-50/70 border border-red-200 rounded-xl">
          <span className="text-[10px] font-bold text-red-800 uppercase block">Total Expenses & Purchases</span>
          <span className="text-lg font-extrabold text-red-900">{formatINR(totalExpense)}</span>
        </div>
        <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl col-span-2 sm:col-span-1">
          <span className="text-[10px] font-bold text-blue-800 uppercase block">Verified Entries</span>
          <span className="text-lg font-extrabold text-blue-900">{entries.length} Transactions</span>
        </div>
      </div>

      {/* Extracted Entries Table (Desktop & Tablet) */}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              <th className="py-3 px-3">Date</th>
              <th className="py-3 px-3">Description</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3 text-right">Income (₹)</th>
              <th className="py-3 px-3 text-right">Expense (₹)</th>
              <th className="py-3 px-3 text-center">OCR Confidence</th>
              <th className="py-3 px-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {entries.map((entry) => {
              const isEditing = editingId === entry.id;

              return (
                <tr
                  key={entry.id}
                  className={`hover:bg-slate-50/80 transition-colors ${
                    entry.lowConfidenceFlag ? "bg-amber-50/40" : ""
                  }`}
                >
                  {/* Date */}
                  <td className="py-3 px-3 font-medium text-slate-900 whitespace-nowrap">
                    {isEditing ? (
                      <input
                        type="date"
                        value={entry.date}
                        onChange={(e) => handleUpdateEntry(entry.id, "date", e.target.value)}
                        className="px-2 py-1 border rounded text-xs bg-white"
                      />
                    ) : (
                      entry.date
                    )}
                  </td>

                  {/* Description */}
                  <td className="py-3 px-3 font-medium">
                    {isEditing ? (
                      <input
                        type="text"
                        value={entry.description}
                        onChange={(e) => handleUpdateEntry(entry.id, "description", e.target.value)}
                        className="w-full px-2 py-1 border rounded text-xs bg-white"
                      />
                    ) : (
                      <div>
                        <span>{entry.description}</span>
                        {entry.lowConfidenceFlag && (
                          <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            <span className="text-[11px] font-bold text-amber-700 flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3 text-amber-600" />
                              <span>Please verify:</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                handleUpdateEntry(entry.id, "expense", entry.expense || 1450);
                              }}
                              className="text-[10px] bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold px-1.5 py-0.5 rounded border border-emerald-300"
                            >
                              ✓ Confirm ₹{entry.expense || 1450}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(entry.id)}
                              className="text-[10px] bg-white hover:bg-slate-100 text-slate-700 font-medium px-1.5 py-0.5 rounded border border-slate-300"
                            >
                              ✎ Edit
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </td>

                  {/* Category */}
                  <td className="py-3 px-3">
                    {isEditing ? (
                      <select
                        value={entry.category}
                        onChange={(e) => handleUpdateEntry(entry.id, "category", e.target.value)}
                        className="px-2 py-1 border rounded text-xs bg-white"
                      >
                        <option value="Sales">Sales</option>
                        <option value="Purchases">Purchases</option>
                        <option value="Expenses">Expenses</option>
                        <option value="Loan Repayment">Loan Repayment</option>
                        <option value="Other Income">Other Income</option>
                        <option value="Other Expense">Other Expense</option>
                      </select>
                    ) : (
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {entry.category}
                      </span>
                    )}
                  </td>

                  {/* Income */}
                  <td className="py-3 px-3 text-right font-extrabold text-emerald-700">
                    {isEditing ? (
                      <input
                        type="number"
                        value={entry.income}
                        onChange={(e) => handleUpdateEntry(entry.id, "income", Number(e.target.value))}
                        className="w-20 px-2 py-1 border rounded text-xs text-right bg-white"
                      />
                    ) : entry.income > 0 ? (
                      formatINR(entry.income)
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </td>

                  {/* Expense */}
                  <td className="py-3 px-3 text-right font-extrabold text-red-700">
                    {isEditing ? (
                      <input
                        type="number"
                        value={entry.expense}
                        onChange={(e) => handleUpdateEntry(entry.id, "expense", Number(e.target.value))}
                        className="w-20 px-2 py-1 border rounded text-xs text-right bg-white"
                      />
                    ) : entry.expense > 0 ? (
                      formatINR(entry.expense)
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </td>

                  {/* Confidence */}
                  <td className="py-3 px-3 text-center">
                    {entry.lowConfidenceFlag ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                        <AlertTriangle className="w-2.5 h-2.5" />
                        <span>Faint Ink (76%)</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        <span>{Math.round(entry.confidence * 100)}% Match</span>
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      {isEditing ? (
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="p-1 rounded text-emerald-700 hover:bg-emerald-100"
                          title="Save row"
                        >
                          <Save className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEditingId(entry.id)}
                          className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                          title="Edit row"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50"
                        title="Delete row"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add New Entry Form Drawer / Toggle */}
      {isAddingNew ? (
        <form onSubmit={handleAddNewEntry} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">Add Missing Ledger Entry</span>
            <button
              type="button"
              onClick={() => setIsAddingNew(false)}
              className="text-xs text-slate-500 hover:text-slate-800"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="px-2.5 py-1.5 border rounded text-xs bg-white"
            />
            <input
              type="text"
              placeholder="Description (e.g. Rice sales)"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="px-2.5 py-1.5 border rounded text-xs bg-white sm:col-span-2"
              required
            />
            <input
              type="number"
              placeholder="Income (₹)"
              value={newIncome}
              onChange={(e) => setNewIncome(e.target.value)}
              className="px-2.5 py-1.5 border rounded text-xs bg-white"
            />
            <input
              type="number"
              placeholder="Expense (₹)"
              value={newExpense}
              onChange={(e) => setNewExpense(e.target.value)}
              className="px-2.5 py-1.5 border rounded text-xs bg-white"
            />
          </div>

          <div className="flex items-center justify-between">
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as any)}
              className="px-2.5 py-1.5 border rounded text-xs bg-white"
            >
              <option value="Sales">Category: Sales</option>
              <option value="Purchases">Category: Purchases</option>
              <option value="Expenses">Category: Expenses</option>
              <option value="Loan Repayment">Category: Loan Repayment</option>
            </select>

            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2 rounded-lg"
            >
              Add to Ledger
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setIsAddingNew(true)}
          className="w-full py-2.5 border border-dashed border-slate-300 hover:border-emerald-500 rounded-xl text-xs font-bold text-slate-600 hover:text-emerald-700 flex items-center justify-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Another Record Manually</span>
        </button>
      )}

      {/* Confirmation CTAs */}
      <div className="border-t border-slate-200 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToUpload}
          className="text-xs font-medium text-slate-500 hover:text-slate-800"
        >
          ← Upload a different ledger photo
        </button>

        <button
          id="btn-confirm-all-records"
          type="button"
          onClick={handleConfirmAll}
          className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-7 py-3 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <span>Confirm All Records & Calculate Financial Health</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

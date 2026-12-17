"use client";

import { useEffect } from "react";

export function BlogCalculatorEnhancer() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    // =========================================================================
    // 1. Food Cost Calculator (Existing)
    // =========================================================================
    const foodCalc = document.querySelector<HTMLElement>(".food-cost-calculator-widget");
    if (foodCalc && foodCalc.dataset.calcEnhanced !== "true") {
      foodCalc.dataset.calcEnhanced = "true";

      const costInput = foodCalc.querySelector<HTMLInputElement>("#calc-serving-cost");
      const priceInput = foodCalc.querySelector<HTMLInputElement>("#calc-selling-price");
      const targetInput = foodCalc.querySelector<HTMLInputElement>("#calc-target-pct");

      const outFoodCostPct = foodCalc.querySelector<HTMLElement>("#calc-out-food-cost-pct");
      const outSuggestedPrice = foodCalc.querySelector<HTMLElement>("#calc-out-suggested-price");
      const outContribution = foodCalc.querySelector<HTMLElement>("#calc-out-contribution");
      const outContributionTarget = foodCalc.querySelector<HTMLElement>("#calc-out-contribution-target");
      const outStatusBadge = foodCalc.querySelector<HTMLElement>("#calc-status-badge");

      function calculateFood() {
        const cost = parseFloat(costInput?.value || "0") || 0;
        const price = parseFloat(priceInput?.value || "0") || 0;
        const target = parseFloat(targetInput?.value || "30") || 30;

        const costPct = price > 0 ? (cost / price) * 100 : 0;
        const targetDecimal = target / 100;
        const suggestedPrice = targetDecimal > 0 ? cost / targetDecimal : 0;
        const contribution = price - cost;
        const contributionTarget = suggestedPrice - cost;

        if (outFoodCostPct) outFoodCostPct.textContent = `${costPct.toFixed(1)}%`;
        if (outSuggestedPrice) outSuggestedPrice.textContent = `Rs. ${Math.round(suggestedPrice).toLocaleString()}`;
        if (outContribution) outContribution.textContent = `Rs. ${Math.round(contribution).toLocaleString()}`;
        if (outContributionTarget) outContributionTarget.textContent = `Rs. ${Math.round(contributionTarget).toLocaleString()}`;

        if (outStatusBadge) {
          if (costPct === 0) {
            outStatusBadge.textContent = "Enter recipe details";
            outStatusBadge.className = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-600";
          } else if (costPct <= 28) {
            outStatusBadge.textContent = "High Margin (Under 28%)";
            outStatusBadge.className = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800";
          } else if (costPct <= 35) {
            outStatusBadge.textContent = "Healthy Planning Range (28%–35%)";
            outStatusBadge.className = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#167c70]/10 text-[#167c70] border border-[#167c70]/20";
          } else {
            outStatusBadge.textContent = "Above Benchmark (>35%)";
            outStatusBadge.className = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800";
          }
        }
      }

      costInput?.addEventListener("input", calculateFood);
      priceInput?.addEventListener("input", calculateFood);
      targetInput?.addEventListener("input", calculateFood);
      calculateFood();
    }

    // =========================================================================
    // 2. Cloud POS vs Desktop POS TCO Cost Calculator
    // =========================================================================
    const tcoCalc = document.querySelector<HTMLElement>(".pos-tco-calculator-widget");
    if (tcoCalc && tcoCalc.dataset.tcoEnhanced !== "true") {
      tcoCalc.dataset.tcoEnhanced = "true";

      const branchesInput = tcoCalc.querySelector<HTMLInputElement | HTMLSelectElement>("#tco-branches");
      const yearsInput = tcoCalc.querySelector<HTMLInputElement | HTMLSelectElement>("#tco-years");
      const cloudMonthlyInput = tcoCalc.querySelector<HTMLInputElement>("#tco-cloud-monthly");
      const desktopLicenseInput = tcoCalc.querySelector<HTMLInputElement>("#tco-desktop-license");
      const desktopSupportInput = tcoCalc.querySelector<HTMLInputElement>("#tco-desktop-support");
      const hardwareInput = tcoCalc.querySelector<HTMLInputElement>("#tco-hardware");

      const outCloudTotal = tcoCalc.querySelector<HTMLElement>("#tco-out-cloud-total");
      const outDesktopTotal = tcoCalc.querySelector<HTMLElement>("#tco-out-desktop-total");
      const outCloudMonthlyAvg = tcoCalc.querySelector<HTMLElement>("#tco-out-cloud-monthly-avg");
      const outDesktopMonthlyAvg = tcoCalc.querySelector<HTMLElement>("#tco-out-desktop-monthly-avg");
      const outDifferenceText = tcoCalc.querySelector<HTMLElement>("#tco-out-diff-text");
      const outVerdictCallout = tcoCalc.querySelector<HTMLElement>("#tco-verdict-callout");

      function calculateTco() {
        const branches = Math.max(1, parseInt(branchesInput?.value || "1", 10) || 1);
        const years = Math.max(1, parseInt(yearsInput?.value || "3", 10) || 3);
        const months = years * 12;

        const cloudMonthly = Math.max(0, parseFloat(cloudMonthlyInput?.value || "2500") || 2500);
        const desktopLicense = Math.max(0, parseFloat(desktopLicenseInput?.value || "30000") || 30000);
        const desktopSupportMonthly = Math.max(0, parseFloat(desktopSupportInput?.value || "1000") || 1000);
        const hardwarePerBranch = Math.max(0, parseFloat(hardwareInput?.value || "50000") || 50000);

        // Hardware cost (applies to both, per branch)
        const totalHardware = hardwarePerBranch * branches;

        // Cloud POS Total: Hardware + (Subscription per branch * months)
        const cloudSoftwareTotal = cloudMonthly * branches * months;
        const cloudGrandTotal = totalHardware + cloudSoftwareTotal;
        const cloudMonthlyPerStore = cloudGrandTotal / months / branches;

        // Desktop POS Total: Hardware + (License per branch) + (Maintenance per branch * months)
        const desktopSoftwareTotal = (desktopLicense * branches) + (desktopSupportMonthly * branches * months);
        const desktopGrandTotal = totalHardware + desktopSoftwareTotal;
        const desktopMonthlyPerStore = desktopGrandTotal / months / branches;

        const diff = Math.abs(cloudGrandTotal - desktopGrandTotal);

        if (outCloudTotal) outCloudTotal.textContent = `Rs. ${Math.round(cloudGrandTotal).toLocaleString()}`;
        if (outDesktopTotal) outDesktopTotal.textContent = `Rs. ${Math.round(desktopGrandTotal).toLocaleString()}`;
        if (outCloudMonthlyAvg) outCloudMonthlyAvg.textContent = `Rs. ${Math.round(cloudMonthlyPerStore).toLocaleString()}/mo per store`;
        if (outDesktopMonthlyAvg) outDesktopMonthlyAvg.textContent = `Rs. ${Math.round(desktopMonthlyPerStore).toLocaleString()}/mo per store`;

        if (outDifferenceText && outVerdictCallout) {
          if (desktopGrandTotal < cloudGrandTotal) {
            outDifferenceText.innerHTML = `On-paper difference: <strong class="text-zinc-900 font-bold">Rs. ${Math.round(diff).toLocaleString()}</strong> lower for desktop software license.`;
            outVerdictCallout.innerHTML = `
              <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
                <strong class="font-bold">Key Cost Reality Check:</strong> While desktop POS appears Rs. ${Math.round(diff).toLocaleString()} cheaper over ${years} years on software fees alone, it <em>excludes</em> local backup drives, Windows server licenses, multi-branch VPN hardware, and data recovery risk in the event of hard drive failure. Cloud POS includes automated offsite backups, zero server overhead, software updates, and mobile remote access.
              </div>
            `;
          } else {
            outDifferenceText.innerHTML = `Cost advantage: <strong class="text-[#167c70] font-bold">Cloud POS saves Rs. ${Math.round(diff).toLocaleString()}</strong> over ${years} years.`;
            outVerdictCallout.innerHTML = `
              <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm">
                <strong class="font-bold">Clear Financial Advantage:</strong> Cloud POS delivers a lower total cost of ownership by Rs. ${Math.round(diff).toLocaleString()}, while including automatic daily cloud backups, continuous software updates, multi-branch inventory tracking, and remote mobile reporting.
              </div>
            `;
          }
        }
      }

      branchesInput?.addEventListener("change", calculateTco);
      branchesInput?.addEventListener("input", calculateTco);
      yearsInput?.addEventListener("change", calculateTco);
      yearsInput?.addEventListener("input", calculateTco);
      cloudMonthlyInput?.addEventListener("input", calculateTco);
      desktopLicenseInput?.addEventListener("input", calculateTco);
      desktopSupportInput?.addEventListener("input", calculateTco);
      hardwareInput?.addEventListener("input", calculateTco);

      calculateTco();
    }

    // =========================================================================
    // 3. Interactive POS Recommendation Quiz Engine
    // =========================================================================
    const quizWidget = document.querySelector<HTMLElement>(".pos-decision-quiz-widget");
    if (quizWidget && quizWidget.dataset.quizEnhanced !== "true") {
      quizWidget.dataset.quizEnhanced = "true";

      const answers: Record<string, string> = {
        q1: "a", // 1 branch
        q2: "a", // Remote monitoring essential
        q3: "a", // Centralized inventory critical
        q4: "a", // Reliable internet
        q5: "a", // Predictable monthly SaaS
      };

      const optionButtons = Array.from(quizWidget.querySelectorAll<HTMLElement>(".quiz-option-btn"));
      const resultTitle = quizWidget.querySelector<HTMLElement>("#quiz-result-title");
      const resultBadge = quizWidget.querySelector<HTMLElement>("#quiz-result-badge");
      const resultDesc = quizWidget.querySelector<HTMLElement>("#quiz-result-desc");
      const scoreCloudEl = quizWidget.querySelector<HTMLElement>("#quiz-score-cloud");
      const scoreDesktopEl = quizWidget.querySelector<HTMLElement>("#quiz-score-desktop");

      function updateQuizResults() {
        let cloudScore = 0;
        let desktopScore = 0;

        // Q1: Branches
        if (answers.q1 === "a") {
          cloudScore += 1;
          desktopScore += 2;
        } else if (answers.q1 === "b") {
          cloudScore += 4;
          desktopScore += 1;
        } else if (answers.q1 === "c") {
          cloudScore += 5;
          desktopScore += 0;
        }

        // Q2: Remote monitoring
        if (answers.q2 === "a") {
          cloudScore += 5;
          desktopScore += 0;
        } else if (answers.q2 === "b") {
          cloudScore += 3;
          desktopScore += 1;
        } else if (answers.q2 === "c") {
          cloudScore += 1;
          desktopScore += 4;
        }

        // Q3: Centralized Inventory
        if (answers.q3 === "a") {
          cloudScore += 5;
          desktopScore += 1;
        } else if (answers.q3 === "b") {
          cloudScore += 2;
          desktopScore += 3;
        } else if (answers.q3 === "c") {
          cloudScore += 2;
          desktopScore += 3;
        }

        // Q4: Internet Reliability
        if (answers.q4 === "a") {
          cloudScore += 4;
          desktopScore += 1;
        } else if (answers.q4 === "b") {
          cloudScore += 4; // Hybrid / Offline mode cloud POS
          desktopScore += 3;
        } else if (answers.q4 === "c") {
          cloudScore += 0;
          desktopScore += 6;
        }

        // Q5: Pricing Model
        if (answers.q5 === "a") {
          cloudScore += 4;
          desktopScore += 1;
        } else if (answers.q5 === "b") {
          cloudScore += 1;
          desktopScore += 4;
        }

        const totalPoints = cloudScore + desktopScore;
        const cloudPct = Math.min(98, Math.max(15, Math.round((cloudScore / totalPoints) * 100)));
        const desktopPct = 100 - cloudPct;

        if (scoreCloudEl) scoreCloudEl.textContent = `${cloudPct}% Match`;
        if (scoreDesktopEl) scoreDesktopEl.textContent = `${desktopPct}% Match`;

        if (answers.q4 === "c" || desktopPct > 65) {
          if (resultTitle) resultTitle.textContent = "Traditional Desktop POS";
          if (resultBadge) {
            resultBadge.textContent = "Best for 100% Offline Single Counter";
            resultBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300";
          }
          if (resultDesc) {
            resultDesc.textContent =
              "Because your store operates without stable internet and you don't require remote mobile monitoring or multi-branch synchronization, a traditional local desktop POS provides reliable standalone counter billing. Ensure you set up daily USB backups to protect against drive crashes.";
          }
        } else if (answers.q4 === "b" && (answers.q1 !== "a" || answers.q2 === "a")) {
          if (resultTitle) resultTitle.textContent = "Hybrid Cloud POS (HulmPOS with Offline Mode)";
          if (resultBadge) {
            resultBadge.textContent = "Recommended: Resilient Multi-Location Setup";
            resultBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#167c70]/10 text-[#167c70] border border-[#167c70]/20";
          }
          if (resultDesc) {
            resultDesc.textContent =
              "You need centralized inventory and remote mobile reporting, but your store experiences intermittent internet hiccups. A modern cloud POS like HulmPOS lets cashiers continue billing and printing receipts during brief drops, automatically uploading queued sales to the cloud upon reconnection.";
          }
        } else {
          if (resultTitle) resultTitle.textContent = "Cloud-Based POS (HulmPOS)";
          if (resultBadge) {
            resultBadge.textContent = "Strongest Recommendation: 95%+ Fit";
            resultBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300";
          }
          if (resultDesc) {
            resultDesc.textContent =
              "Cloud POS is the clear winner for your operational workflow. You benefit from real-time smartphone reporting, centralized inventory across branches, zero local server maintenance, automated data backups, and a low predictable monthly investment starting at PKR 2,500/month.";
          }
        }
      }

      optionButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const q = btn.dataset.q;
          const val = btn.dataset.val;
          if (!q || !val) return;

          answers[q] = val;

          // Toggle styling in same group
          const siblingButtons = quizWidget.querySelectorAll<HTMLElement>(`.quiz-option-btn[data-q="${q}"]`);
          siblingButtons.forEach((sib) => {
            if (sib.dataset.val === val) {
              sib.classList.add("border-[#167c70]", "bg-[#167c70]/10", "text-[#0F2A26]", "ring-2", "ring-[#167c70]/20");
              sib.classList.remove("border-[#E4E2DA]", "bg-white", "text-zinc-600");
              const checkDot = sib.querySelector(".quiz-radio-dot");
              if (checkDot) checkDot.classList.replace("border-zinc-300", "border-[#167c70]");
              const innerDot = sib.querySelector(".quiz-radio-inner");
              if (innerDot) innerDot.classList.remove("hidden");
            } else {
              sib.classList.remove("border-[#167c70]", "bg-[#167c70]/10", "text-[#0F2A26]", "ring-2", "ring-[#167c70]/20");
              sib.classList.add("border-[#E4E2DA]", "bg-white", "text-zinc-600");
              const checkDot = sib.querySelector(".quiz-radio-dot");
              if (checkDot) checkDot.classList.replace("border-[#167c70]", "border-zinc-300");
              const innerDot = sib.querySelector(".quiz-radio-inner");
              if (innerDot) innerDot.classList.add("hidden");
            }
          });

          updateQuizResults();
        });
      });

      // Initial score calculation
      updateQuizResults();
    }

    // =========================================================================
    // 4. Cash Drawer Shortage & Reconciliation Calculator
    // =========================================================================
    const cashCalc = document.querySelector<HTMLElement>(".cash-drawer-calculator-widget");
    if (cashCalc && cashCalc.dataset.cashEnhanced !== "true") {
      cashCalc.dataset.cashEnhanced = "true";

      const inOpening = cashCalc.querySelector<HTMLInputElement>("#cash-calc-opening");
      const inSales = cashCalc.querySelector<HTMLInputElement>("#cash-calc-sales");
      const inOtherIn = cashCalc.querySelector<HTMLInputElement>("#cash-calc-other-in");
      const inRefunds = cashCalc.querySelector<HTMLInputElement>("#cash-calc-refunds");
      const inExpenses = cashCalc.querySelector<HTMLInputElement>("#cash-calc-expenses");
      const inRemoved = cashCalc.querySelector<HTMLInputElement>("#cash-calc-removed");
      const inActual = cashCalc.querySelector<HTMLInputElement>("#cash-calc-actual");

      const outTotalIn = cashCalc.querySelector<HTMLElement>("#cash-calc-out-total-in");
      const outTotalOut = cashCalc.querySelector<HTMLElement>("#cash-calc-out-total-out");
      const outExpected = cashCalc.querySelector<HTMLElement>("#cash-calc-out-expected");
      const outActual = cashCalc.querySelector<HTMLElement>("#cash-calc-out-actual");
      const outDiff = cashCalc.querySelector<HTMLElement>("#cash-calc-out-diff");
      const outStatusBadge = cashCalc.querySelector<HTMLElement>("#cash-calc-status-badge");
      const outAnalysis = cashCalc.querySelector<HTMLElement>("#cash-calc-analysis");
      const outDiffContainer = cashCalc.querySelector<HTMLElement>("#cash-calc-diff-container");

      function calculateCashDrawer() {
        const opening = Math.max(0, parseFloat(inOpening?.value || "0") || 0);
        const sales = Math.max(0, parseFloat(inSales?.value || "0") || 0);
        const otherIn = Math.max(0, parseFloat(inOtherIn?.value || "0") || 0);
        const refunds = Math.max(0, parseFloat(inRefunds?.value || "0") || 0);
        const expenses = Math.max(0, parseFloat(inExpenses?.value || "0") || 0);
        const removed = Math.max(0, parseFloat(inRemoved?.value || "0") || 0);
        const actual = Math.max(0, parseFloat(inActual?.value || "0") || 0);

        const totalIn = opening + sales + otherIn;
        const totalOut = refunds + expenses + removed;
        const expected = totalIn - totalOut;
        const diff = actual - expected;

        if (outTotalIn) outTotalIn.textContent = `Rs. ${Math.round(totalIn).toLocaleString()}`;
        if (outTotalOut) outTotalOut.textContent = `Rs. ${Math.round(totalOut).toLocaleString()}`;
        if (outExpected) outExpected.textContent = `Rs. ${Math.round(expected).toLocaleString()}`;
        if (outActual) outActual.textContent = `Rs. ${Math.round(actual).toLocaleString()}`;

        if (outDiff) {
          if (diff < 0) {
            outDiff.textContent = `- Rs. ${Math.abs(Math.round(diff)).toLocaleString()}`;
          } else if (diff > 0) {
            outDiff.textContent = `+ Rs. ${Math.round(diff).toLocaleString()}`;
          } else {
            outDiff.textContent = `Rs. 0 (Balanced)`;
          }
        }

        if (outDiffContainer && outStatusBadge && outAnalysis && outDiff) {
          if (diff < 0) {
            // Shortage
            outDiffContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-rose-300 bg-rose-50/80 transition-all";
            outDiff.className = "text-2xl sm:text-3xl font-extrabold text-rose-700 font-mono";
            outStatusBadge.textContent = "Cash Shortage (Discrepancy)";
            outStatusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-200 text-rose-900 border border-rose-300";
            outAnalysis.innerHTML = `
              <div class="text-sm text-rose-950 space-y-1.5">
                <p class="font-semibold text-rose-900">Your cash drawer is short by Rs. ${Math.abs(Math.round(diff)).toLocaleString()}.</p>
                <p class="text-xs text-rose-800 leading-relaxed font-normal">
                  Immediate checklist: (1) Check if an unrecorded petty cash expense or supplier payment was made. (2) Confirm if a customer paid via card/bank transfer but the cashier marked it as cash. (3) Verify change errors at checkout.
                </p>
              </div>
            `;
          } else if (diff > 0) {
            // Overage
            outDiffContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-blue-300 bg-blue-50/80 transition-all";
            outDiff.className = "text-2xl sm:text-3xl font-extrabold text-blue-700 font-mono";
            outStatusBadge.textContent = "Cash Overage (Surplus)";
            outStatusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-200 text-blue-900 border border-blue-300";
            outAnalysis.innerHTML = `
              <div class="text-sm text-blue-950 space-y-1.5">
                <p class="font-semibold text-blue-900">Your drawer has Rs. ${Math.round(diff).toLocaleString()} more cash than recorded sales.</p>
                <p class="text-xs text-blue-800 leading-relaxed font-normal">
                  Immediate checklist: (1) Check if a transaction was completed without ringing it up on the POS. (2) Confirm if a cashier forgot to enter a customer change amount. (3) Check if opening cash was higher than entered in Start Day.
                </p>
              </div>
            `;
          } else {
            // Exactly Balanced
            outDiffContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/80 transition-all";
            outDiff.className = "text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono";
            outStatusBadge.textContent = "Perfectly Balanced (100% Reconciled)";
            outStatusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-200 text-emerald-900 border border-emerald-300";
            outAnalysis.innerHTML = `
              <div class="text-sm text-emerald-950 space-y-1.5">
                <p class="font-semibold text-emerald-900">Zero variance! Your drawer matches POS records completely.</p>
                <p class="text-xs text-emerald-800 leading-relaxed font-normal">
                  All physical cash counted matches your recorded opening cash, net sales, and recorded drawer disbursements exactly.
                </p>
              </div>
            `;
          }
        }
      }

      const allInputs = [inOpening, inSales, inOtherIn, inRefunds, inExpenses, inRemoved, inActual];
      allInputs.forEach((input) => {
        input?.addEventListener("input", calculateCashDrawer);
      });

      calculateCashDrawer();
    }

    // =========================================================================
    // 5. Interactive Cash Denomination Counter Tool
    // =========================================================================
    const denomWidget = document.querySelector<HTMLElement>(".cash-denomination-counter-widget");
    if (denomWidget && denomWidget.dataset.denomEnhanced !== "true") {
      denomWidget.dataset.denomEnhanced = "true";
      const widget = denomWidget;

      const denominations = [5000, 1000, 500, 100, 75, 50, 20, 10];
      const grandTotalEl = widget.querySelector<HTMLElement>("#denom-grand-total");
      const coinsInput = widget.querySelector<HTMLInputElement>("#denom-coins");
      const copyBtn = widget.querySelector<HTMLButtonElement>("#denom-copy-btn");
      const copyFeedback = widget.querySelector<HTMLElement>("#denom-copy-feedback");

      function updateDenominations() {
        let total = 0;
        denominations.forEach((d) => {
          const input = widget.querySelector<HTMLInputElement>(`#denom-count-${d}`);
          const subtotalEl = widget.querySelector<HTMLElement>(`#denom-sub-${d}`);
          const count = Math.max(0, parseInt(input?.value || "0", 10) || 0);
          const subtotal = count * d;
          total += subtotal;
          if (subtotalEl) {
            subtotalEl.textContent = `Rs. ${subtotal.toLocaleString()}`;
          }
        });

        const coins = Math.max(0, parseFloat(coinsInput?.value || "0") || 0);
        total += coins;

        if (grandTotalEl) {
          grandTotalEl.textContent = `Rs. ${Math.round(total).toLocaleString()}`;
        }
        return total;
      }

      denominations.forEach((d) => {
        const input = widget.querySelector<HTMLInputElement>(`#denom-count-${d}`);
        input?.addEventListener("input", updateDenominations);
      });

      coinsInput?.addEventListener("input", updateDenominations);

      copyBtn?.addEventListener("click", () => {
        const total = updateDenominations();
        const mainActualInput = document.querySelector<HTMLInputElement>("#cash-calc-actual");
        if (mainActualInput) {
          mainActualInput.value = Math.round(total).toString();
          mainActualInput.dispatchEvent(new Event("input", { bubbles: true }));
          mainActualInput.scrollIntoView({ behavior: "smooth", block: "center" });

          if (copyFeedback) {
            copyFeedback.classList.remove("hidden");
            copyFeedback.textContent = `✓ Copied Rs. ${Math.round(total).toLocaleString()} to closing cash!`;
            setTimeout(() => {
              copyFeedback.classList.add("hidden");
            }, 3500);
          }
        }
      });

      updateDenominations();
    }

    // =========================================================================
    // 6. Payment Breakdown & Daily Reconciliation Calculator
    // =========================================================================
    const payReconcile = document.querySelector<HTMLElement>(".payment-reconciliation-calculator-widget");
    if (payReconcile && payReconcile.dataset.payEnhanced !== "true") {
      payReconcile.dataset.payEnhanced = "true";
      const widget = payReconcile;

      const inCash = widget.querySelector<HTMLInputElement>("#pay-calc-cash");
      const inCard = widget.querySelector<HTMLInputElement>("#pay-calc-card");
      const inBank = widget.querySelector<HTMLInputElement>("#pay-calc-bank");
      const inTotalBill = widget.querySelector<HTMLInputElement>("#pay-calc-total-bill");

      const outTotalPaid = widget.querySelector<HTMLElement>("#pay-calc-out-total-paid");
      const outTotalBill = widget.querySelector<HTMLElement>("#pay-calc-out-total-bill");
      const outDiff = widget.querySelector<HTMLElement>("#pay-calc-out-diff");
      const outDiffContainer = widget.querySelector<HTMLElement>("#pay-calc-diff-container");
      const outBadge = widget.querySelector<HTMLElement>("#pay-calc-out-badge");
      const outAnalysis = widget.querySelector<HTMLElement>("#pay-calc-out-analysis");

      const barCash = widget.querySelector<HTMLElement>("#pay-calc-bar-cash");
      const barCard = widget.querySelector<HTMLElement>("#pay-calc-bar-card");
      const barBank = widget.querySelector<HTMLElement>("#pay-calc-bar-bank");
      const txtCashPct = widget.querySelector<HTMLElement>("#pay-calc-pct-cash");
      const txtCardPct = widget.querySelector<HTMLElement>("#pay-calc-pct-card");
      const txtBankPct = widget.querySelector<HTMLElement>("#pay-calc-pct-bank");

      const presetBtn = widget.querySelector<HTMLButtonElement>("#pay-calc-preset-btn");
      const clearBtn = widget.querySelector<HTMLButtonElement>("#pay-calc-clear-btn");

      function calculatePaymentReconciliation() {
        const cash = Math.max(0, parseFloat(inCash?.value || "0") || 0);
        const card = Math.max(0, parseFloat(inCard?.value || "0") || 0);
        const bank = Math.max(0, parseFloat(inBank?.value || "0") || 0);
        const bill = Math.max(0, parseFloat(inTotalBill?.value || "0") || 0);

        const totalPaid = cash + card + bank;
        const diff = totalPaid - bill;

        if (outTotalPaid) outTotalPaid.textContent = `Rs. ${Math.round(totalPaid).toLocaleString()}`;
        if (outTotalBill) outTotalBill.textContent = `Rs. ${Math.round(bill).toLocaleString()}`;

        // Percentage calculations
        if (totalPaid > 0) {
          const pctCash = ((cash / totalPaid) * 100).toFixed(1);
          const pctCard = ((card / totalPaid) * 100).toFixed(1);
          const pctBank = ((bank / totalPaid) * 100).toFixed(1);

          if (txtCashPct) txtCashPct.textContent = `${pctCash}% (Rs. ${Math.round(cash).toLocaleString()})`;
          if (txtCardPct) txtCardPct.textContent = `${pctCard}% (Rs. ${Math.round(card).toLocaleString()})`;
          if (txtBankPct) txtBankPct.textContent = `${pctBank}% (Rs. ${Math.round(bank).toLocaleString()})`;

          if (barCash) barCash.style.width = `${pctCash}%`;
          if (barCard) barCard.style.width = `${pctCard}%`;
          if (barBank) barBank.style.width = `${pctBank}%`;
        } else {
          if (txtCashPct) txtCashPct.textContent = `0%`;
          if (txtCardPct) txtCardPct.textContent = `0%`;
          if (txtBankPct) txtBankPct.textContent = `0%`;
          if (barCash) barCash.style.width = `0%`;
          if (barCard) barCard.style.width = `0%`;
          if (barBank) barBank.style.width = `0%`;
        }

        if (outDiff && outDiffContainer && outBadge && outAnalysis) {
          if (Math.abs(diff) < 0.01) {
            // Balanced
            outDiff.textContent = "Rs. 0 (Fully Reconciled)";
            outDiff.className = "text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono";
            outDiffContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/80 transition-all";
            outBadge.textContent = "Payments Match Total Sales Perfectly";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-200 text-emerald-900 border border-emerald-300";
            outAnalysis.innerHTML = `
              <p class="font-semibold text-emerald-900 text-sm m-0">All payment channels add up exactly to Rs. ${Math.round(bill).toLocaleString()}.</p>
              <p class="text-xs text-emerald-800 leading-relaxed font-normal mt-1 m-0">
                Next steps: (1) Verify physical drawer has Rs. ${Math.round(cash).toLocaleString()} plus opening float. (2) Match Rs. ${Math.round(card).toLocaleString()} with POS card terminal batch slips. (3) Verify Rs. ${Math.round(bank).toLocaleString()} in actual bank credits.
              </p>
            `;
          } else if (diff < 0) {
            // Shortfall
            const missing = Math.abs(diff);
            outDiff.textContent = `- Rs. ${Math.round(missing).toLocaleString()} (Uncollected / Unrecorded)`;
            outDiff.className = "text-2xl sm:text-3xl font-extrabold text-rose-700 font-mono";
            outDiffContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-rose-300 bg-rose-50/80 transition-all";
            outBadge.textContent = "Payment Shortfall Detected";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-200 text-rose-900 border border-rose-300";
            outAnalysis.innerHTML = `
              <p class="font-semibold text-rose-900 text-sm m-0">Recorded payments are Rs. ${Math.round(missing).toLocaleString()} less than total sales.</p>
              <p class="text-xs text-rose-800 leading-relaxed font-normal mt-1 m-0">
                Action required: Check if a sale was rung up on credit (Khata), if an unrecorded discount was given, or if a cashier forgot to enter a portion of a split payment.
              </p>
            `;
          } else {
            // Excess
            outDiff.textContent = `+ Rs. ${Math.round(diff).toLocaleString()} (Surplus Payments)`;
            outDiff.className = "text-2xl sm:text-3xl font-extrabold text-blue-700 font-mono";
            outDiffContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-blue-300 bg-blue-50/80 transition-all";
            outBadge.textContent = "Payments Exceed Recorded Sales";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-200 text-blue-900 border border-blue-300";
            outAnalysis.innerHTML = `
              <p class="font-semibold text-blue-900 text-sm m-0">Tendered payments exceed total sales by Rs. ${Math.round(diff).toLocaleString()}.</p>
              <p class="text-xs text-blue-800 leading-relaxed font-normal mt-1 m-0">
                Action required: Check if a transaction was double-counted, or if extra customer change was kept, or if an unrecorded transaction occurred.
              </p>
            `;
          }
        }
      }

      [inCash, inCard, inBank, inTotalBill].forEach((el) => {
        el?.addEventListener("input", calculatePaymentReconciliation);
      });

      presetBtn?.addEventListener("click", () => {
        if (inCash) inCash.value = "12500";
        if (inCard) inCard.value = "8200";
        if (inBank) inBank.value = "6300";
        if (inTotalBill) inTotalBill.value = "27000";
        calculatePaymentReconciliation();
      });

      clearBtn?.addEventListener("click", () => {
        if (inCash) inCash.value = "0";
        if (inCard) inCard.value = "0";
        if (inBank) inBank.value = "0";
        if (inTotalBill) inTotalBill.value = "0";
        calculatePaymentReconciliation();
      });

      calculatePaymentReconciliation();
    }

    // =========================================================================
    // 7. Split Payment Tender Splitter Tool
    // =========================================================================
    const splitWidget = document.querySelector<HTMLElement>(".split-payment-calculator-widget");
    if (splitWidget && splitWidget.dataset.splitEnhanced !== "true") {
      splitWidget.dataset.splitEnhanced = "true";
      const widget = splitWidget;

      const inBill = widget.querySelector<HTMLInputElement>("#split-bill-total");
      const inCash = widget.querySelector<HTMLInputElement>("#split-tender-cash");
      const inCard = widget.querySelector<HTMLInputElement>("#split-tender-card");
      const inBank = widget.querySelector<HTMLInputElement>("#split-tender-bank");

      const outPaid = widget.querySelector<HTMLElement>("#split-out-total-paid");
      const outRemaining = widget.querySelector<HTMLElement>("#split-out-remaining");
      const outBadge = widget.querySelector<HTMLElement>("#split-out-badge");
      const outStatusText = widget.querySelector<HTMLElement>("#split-out-status-text");
      const outBox = widget.querySelector<HTMLElement>("#split-out-box");

      const preset15k = widget.querySelector<HTMLButtonElement>("#split-preset-15k");
      const preset50k = widget.querySelector<HTMLButtonElement>("#split-preset-50k");

      function updateSplitTender() {
        const bill = Math.max(0, parseFloat(inBill?.value || "0") || 0);
        const cash = Math.max(0, parseFloat(inCash?.value || "0") || 0);
        const card = Math.max(0, parseFloat(inCard?.value || "0") || 0);
        const bank = Math.max(0, parseFloat(inBank?.value || "0") || 0);

        const totalPaid = cash + card + bank;
        const diff = bill - totalPaid;

        if (outPaid) outPaid.textContent = `Rs. ${Math.round(totalPaid).toLocaleString()}`;

        if (outRemaining && outBadge && outStatusText && outBox) {
          if (bill === 0 && totalPaid === 0) {
            outRemaining.textContent = "Rs. 0";
            outBadge.textContent = "Enter Bill Amount";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-zinc-200 text-zinc-800";
            outStatusText.textContent = "Enter bill and customer payment allocations above.";
            outBox.className = "p-4 sm:p-5 rounded-2xl border border-zinc-200 bg-white transition-all";
          } else if (Math.abs(diff) < 0.01) {
            outRemaining.textContent = "Rs. 0 (Fully Paid)";
            outRemaining.className = "text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono";
            outBadge.textContent = "Split Payment Complete & Balanced";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-200 text-emerald-900 border border-emerald-300";
            outStatusText.innerHTML = `Customer has completely settled the Rs. ${Math.round(bill).toLocaleString()} bill using 3 separate payment channels. The cashier can finalize checkout and issue the receipt.`;
            outBox.className = "p-4 sm:p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/80 transition-all";
          } else if (diff > 0) {
            outRemaining.textContent = `Rs. ${Math.round(diff).toLocaleString()} Still Due`;
            outRemaining.className = "text-2xl sm:text-3xl font-extrabold text-amber-700 font-mono";
            outBadge.textContent = "Partial Payment (Amount Due)";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-200 text-amber-900 border border-amber-300";
            outStatusText.innerHTML = `Customer still owes <strong>Rs. ${Math.round(diff).toLocaleString()}</strong> to complete this purchase. Collect remaining amount via cash, card, or bank transfer before completing checkout.`;
            outBox.className = "p-4 sm:p-5 rounded-2xl border-2 border-amber-300 bg-amber-50/80 transition-all";
          } else {
            const change = Math.abs(diff);
            outRemaining.textContent = `Rs. ${Math.round(change).toLocaleString()} Change Due`;
            outRemaining.className = "text-2xl sm:text-3xl font-extrabold text-blue-700 font-mono";
            outBadge.textContent = "Overpayment / Return Cash Change";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-200 text-blue-900 border border-blue-300";
            outStatusText.innerHTML = `Customer has overpaid by <strong>Rs. ${Math.round(change).toLocaleString()}</strong>. Cashier must return this change amount from the cash drawer.`;
            outBox.className = "p-4 sm:p-5 rounded-2xl border-2 border-blue-300 bg-blue-50/80 transition-all";
          }
        }
      }

      [inBill, inCash, inCard, inBank].forEach((el) => {
        el?.addEventListener("input", updateSplitTender);
      });

      preset15k?.addEventListener("click", () => {
        if (inBill) inBill.value = "15000";
        if (inCash) inCash.value = "5000";
        if (inCard) inCard.value = "4000";
        if (inBank) inBank.value = "6000";
        updateSplitTender();
      });

      preset50k?.addEventListener("click", () => {
        if (inBill) inBill.value = "50000";
        if (inCash) inCash.value = "20000";
        if (inCard) inCard.value = "15000";
        if (inBank) inBank.value = "15000";
        updateSplitTender();
      });

      updateSplitTender();
    }

    // =========================================================================
    // 8. Stock Discrepancy & Inventory Confusion Cost Calculator
    // =========================================================================
    const stockCalc = document.querySelector<HTMLElement>(".stock-discrepancy-calculator-widget");
    if (stockCalc && stockCalc.dataset.stockEnhanced !== "true") {
      stockCalc.dataset.stockEnhanced = "true";
      const widget = stockCalc;

      const inAvgPrice = widget.querySelector<HTMLInputElement>("#stock-calc-avg-price");
      const inDailySales = widget.querySelector<HTMLInputElement>("#stock-calc-daily-sales");
      const inForgottenRate = widget.querySelector<HTMLInputElement>("#stock-calc-forgotten-rate");
      const inLostSales = widget.querySelector<HTMLInputElement>("#stock-calc-lost-sales");
      const inAuditHours = widget.querySelector<HTMLInputElement>("#stock-calc-audit-hours");
      const inHourlyRate = widget.querySelector<HTMLInputElement>("#stock-calc-hourly-rate");

      const outMonthlyDiscrepancy = widget.querySelector<HTMLElement>("#stock-calc-out-monthly-discrepancy");
      const outMonthlyLostSales = widget.querySelector<HTMLElement>("#stock-calc-out-monthly-lost-sales");
      const outMonthlyAuditCost = widget.querySelector<HTMLElement>("#stock-calc-out-monthly-audit-cost");
      const outTotalLoss = widget.querySelector<HTMLElement>("#stock-calc-out-total-loss");
      const outNetSavings = widget.querySelector<HTMLElement>("#stock-calc-out-net-savings");
      const outRoiBadge = widget.querySelector<HTMLElement>("#stock-calc-out-roi-badge");
      const outAnalysis = widget.querySelector<HTMLElement>("#stock-calc-out-analysis");

      const btnBoutique = widget.querySelector<HTMLButtonElement>("#stock-preset-boutique");
      const btnGrocery = widget.querySelector<HTMLButtonElement>("#stock-preset-grocery");
      const btnPharmacy = widget.querySelector<HTMLButtonElement>("#stock-preset-pharmacy");

      function calculateStockLoss() {
        const avgPrice = Math.max(0, parseFloat(inAvgPrice?.value || "0") || 0);
        const forgottenPerWeek = Math.max(0, parseFloat(inForgottenRate?.value || "0") || 0);
        const lostSalesPerWeek = Math.max(0, parseFloat(inLostSales?.value || "0") || 0);
        const auditHoursMonth = Math.max(0, parseFloat(inAuditHours?.value || "0") || 0);
        const hourlyRate = Math.max(0, parseFloat(inHourlyRate?.value || "0") || 0);

        // 4.33 weeks per month
        const monthlyForgottenItems = forgottenPerWeek * 4.33;
        const monthlyDiscrepancyCost = monthlyForgottenItems * avgPrice;

        const monthlyLostSalesItems = lostSalesPerWeek * 4.33;
        const monthlyLostSalesCost = monthlyLostSalesItems * avgPrice;

        const monthlyLaborCost = auditHoursMonth * hourlyRate;

        const totalMonthlyLoss = monthlyDiscrepancyCost + monthlyLostSalesCost + monthlyLaborCost;
        const hulmCost = 2500; // Rs. 2,500/month
        const netMonthlyBenefit = Math.max(0, totalMonthlyLoss - hulmCost);
        const roiMultiple = totalMonthlyLoss > 0 ? (totalMonthlyLoss / hulmCost).toFixed(1) : "0";

        if (outMonthlyDiscrepancy) outMonthlyDiscrepancy.textContent = `Rs. ${Math.round(monthlyDiscrepancyCost).toLocaleString()}`;
        if (outMonthlyLostSales) outMonthlyLostSales.textContent = `Rs. ${Math.round(monthlyLostSalesCost).toLocaleString()}`;
        if (outMonthlyAuditCost) outMonthlyAuditCost.textContent = `Rs. ${Math.round(monthlyLaborCost).toLocaleString()}`;
        if (outTotalLoss) outTotalLoss.textContent = `Rs. ${Math.round(totalMonthlyLoss).toLocaleString()}`;
        if (outNetSavings) outNetSavings.textContent = `Rs. ${Math.round(netMonthlyBenefit).toLocaleString()}/month`;

        if (outRoiBadge && outAnalysis) {
          if (totalMonthlyLoss <= 2500) {
            outRoiBadge.textContent = "Low Friction (1.0x Break-even)";
            outRoiBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-zinc-200 text-zinc-800";
            outAnalysis.innerHTML = `
              <p class="text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal m-0">
                Even at minimal stock variance, connecting checkout to inventory guarantees clean daily audit trails and eliminates hours spent in year-end manual inventory recounts.
              </p>
            `;
          } else if (totalMonthlyLoss <= 15000) {
            outRoiBadge.textContent = `High Value: ${roiMultiple}x Return on Investment`;
            outRoiBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900 border border-blue-300";
            outAnalysis.innerHTML = `
              <p class="text-xs sm:text-sm text-blue-950 leading-relaxed font-normal m-0">
                You are currently losing approx. <strong class="text-blue-900 font-bold">Rs. ${Math.round(totalMonthlyLoss).toLocaleString()}</strong> every month to untracked stock sales and manual recounts. HulmPOS (Rs. 2,500/mo) pays for itself in just <strong>${Math.max(1, Math.round(30 / parseFloat(roiMultiple)))} days</strong>!
              </p>
            `;
          } else {
            outRoiBadge.textContent = `Critical Leakage: ${roiMultiple}x ROI with HulmPOS`;
            outRoiBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-900 border border-rose-300";
            outAnalysis.innerHTML = `
              <p class="text-xs sm:text-sm text-rose-950 leading-relaxed font-normal m-0">
                Critical financial drain! Disconnected registers are costing your retail business an estimated <strong class="text-rose-900 font-bold">Rs. ${Math.round(totalMonthlyLoss).toLocaleString()} per month</strong>. Moving to HulmPOS puts Rs. ${Math.round(netMonthlyBenefit).toLocaleString()} back into your business profit every single month.
              </p>
            `;
          }
        }
      }

      [inAvgPrice, inDailySales, inForgottenRate, inLostSales, inAuditHours, inHourlyRate].forEach((el) => {
        el?.addEventListener("input", calculateStockLoss);
      });

      btnBoutique?.addEventListener("click", () => {
        if (inAvgPrice) inAvgPrice.value = "2800";
        if (inDailySales) inDailySales.value = "25";
        if (inForgottenRate) inForgottenRate.value = "4";
        if (inLostSales) inLostSales.value = "3";
        if (inAuditHours) inAuditHours.value = "10";
        if (inHourlyRate) inHourlyRate.value = "500";
        calculateStockLoss();
      });

      btnGrocery?.addEventListener("click", () => {
        if (inAvgPrice) inAvgPrice.value = "450";
        if (inDailySales) inDailySales.value = "180";
        if (inForgottenRate) inForgottenRate.value = "15";
        if (inLostSales) inLostSales.value = "8";
        if (inAuditHours) inAuditHours.value = "20";
        if (inHourlyRate) inHourlyRate.value = "400";
        calculateStockLoss();
      });

      btnPharmacy?.addEventListener("click", () => {
        if (inAvgPrice) inAvgPrice.value = "1200";
        if (inDailySales) inDailySales.value = "60";
        if (inForgottenRate) inForgottenRate.value = "6";
        if (inLostSales) inLostSales.value = "4";
        if (inAuditHours) inAuditHours.value = "14";
        if (inHourlyRate) inHourlyRate.value = "500";
        calculateStockLoss();
      });

      calculateStockLoss();
    }

    // =========================================================================
    // 9. Stock Reconciliation Balance Simulator (Expected vs Shelf Count)
    // =========================================================================
    const reconWidget = document.querySelector<HTMLElement>(".stock-reconciliation-simulator-widget");
    if (reconWidget && reconWidget.dataset.reconEnhanced !== "true") {
      reconWidget.dataset.reconEnhanced = "true";
      const widget = reconWidget;

      const inOpening = widget.querySelector<HTMLInputElement>("#recon-opening");
      const inPurchases = widget.querySelector<HTMLInputElement>("#recon-purchases");
      const inSales = widget.querySelector<HTMLInputElement>("#recon-sales");
      const inReturns = widget.querySelector<HTMLInputElement>("#recon-returns");
      const inDamage = widget.querySelector<HTMLInputElement>("#recon-damage");
      const inActual = widget.querySelector<HTMLInputElement>("#recon-actual");

      const outExpected = widget.querySelector<HTMLElement>("#recon-out-expected");
      const outActual = widget.querySelector<HTMLElement>("#recon-out-actual");
      const outVariance = widget.querySelector<HTMLElement>("#recon-out-variance");
      const outContainer = widget.querySelector<HTMLElement>("#recon-out-container");
      const outBadge = widget.querySelector<HTMLElement>("#recon-out-badge");
      const outAnalysis = widget.querySelector<HTMLElement>("#recon-out-analysis");

      const btnReset = widget.querySelector<HTMLButtonElement>("#recon-btn-reset");
      const btnExample = widget.querySelector<HTMLButtonElement>("#recon-btn-example");

      function updateRecon() {
        const opening = Math.max(0, parseInt(inOpening?.value || "0", 10) || 0);
        const purchases = Math.max(0, parseInt(inPurchases?.value || "0", 10) || 0);
        const sales = Math.max(0, parseInt(inSales?.value || "0", 10) || 0);
        const returns = Math.max(0, parseInt(inReturns?.value || "0", 10) || 0);
        const damage = Math.max(0, parseInt(inDamage?.value || "0", 10) || 0);
        const actual = Math.max(0, parseInt(inActual?.value || "0", 10) || 0);

        // Expected = Opening + Purchases - Sales + Returns - Damage
        const expected = opening + purchases - sales + returns - damage;
        const variance = actual - expected;

        if (outExpected) outExpected.textContent = `${expected} Pcs`;
        if (outActual) outActual.textContent = `${actual} Pcs`;

        if (outVariance) {
          if (variance === 0) {
            outVariance.textContent = `0 Pcs (Balanced)`;
          } else if (variance > 0) {
            outVariance.textContent = `+${variance} Pcs (Surplus)`;
          } else {
            outVariance.textContent = `${variance} Pcs (Missing / Shortage)`;
          }
        }

        if (outContainer && outBadge && outAnalysis) {
          if (variance === 0) {
            outContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/80 transition-all";
            if (outVariance) outVariance.className = "text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono";
            outBadge.textContent = "100% Balanced & Reconciled";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-200 text-emerald-900 border border-emerald-300";
            outAnalysis.innerHTML = `
              <p class="font-semibold text-emerald-900 text-sm m-0">Zero Inventory Variance!</p>
              <p class="text-xs text-emerald-800 leading-relaxed font-normal mt-1 m-0">
                Your physical shelf count (${actual} pcs) matches expected inventory exactly. All sales, incoming supplier batches, and customer returns have been recorded accurately.
              </p>
            `;
          } else if (variance < 0) {
            const missing = Math.abs(variance);
            outContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-rose-300 bg-rose-50/80 transition-all";
            if (outVariance) outVariance.className = "text-2xl sm:text-3xl font-extrabold text-rose-700 font-mono";
            outBadge.textContent = "Inventory Shortage / Phantom Stock";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-200 text-rose-900 border border-rose-300";
            outAnalysis.innerHTML = `
              <p class="font-semibold text-rose-900 text-sm m-0">${missing} units missing from shelves!</p>
              <p class="text-xs text-rose-800 leading-relaxed font-normal mt-1 m-0">
                <strong>Probable Causes:</strong> (1) Staff sold ${missing} units at counter but forgot to ring them up on POS/register. (2) Damaged items were discarded without logging write-offs. (3) Stock shrinkage or theft.
              </p>
            `;
          } else {
            outContainer.className = "p-4 sm:p-5 rounded-2xl border-2 border-blue-300 bg-blue-50/80 transition-all";
            if (outVariance) outVariance.className = "text-2xl sm:text-3xl font-extrabold text-blue-700 font-mono";
            outBadge.textContent = "Inventory Surplus / Unrecorded Inward";
            outBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-200 text-blue-900 border border-blue-300";
            outAnalysis.innerHTML = `
              <p class="font-semibold text-blue-900 text-sm m-0">${variance} extra units counted on shelf.</p>
              <p class="text-xs text-blue-800 leading-relaxed font-normal mt-1 m-0">
                <strong>Probable Causes:</strong> (1) Supplier delivered new carton but staff forgot to log the Goods Received Note (GRN). (2) Customer returned items that were placed back on shelves without a digital POS return.
              </p>
            `;
          }
        }
      }

      [inOpening, inPurchases, inSales, inReturns, inDamage, inActual].forEach((el) => {
        el?.addEventListener("input", updateRecon);
      });

      btnReset?.addEventListener("click", () => {
        if (inOpening) inOpening.value = "100";
        if (inPurchases) inPurchases.value = "0";
        if (inSales) inSales.value = "0";
        if (inReturns) inReturns.value = "0";
        if (inDamage) inDamage.value = "0";
        if (inActual) inActual.value = "100";
        updateRecon();
      });

      btnExample?.addEventListener("click", () => {
        if (inOpening) inOpening.value = "100";
        if (inPurchases) inPurchases.value = "20";
        if (inSales) inSales.value = "35";
        if (inReturns) inReturns.value = "0";
        if (inDamage) inDamage.value = "0";
        if (inActual) inActual.value = "75";
        updateRecon();
      });

      updateRecon();
    }

    // =========================================================================
    // 10. Interactive Stock Management Health Quiz
    // =========================================================================
    const stockQuiz = document.querySelector<HTMLElement>(".stock-audit-quiz-widget");
    if (stockQuiz && stockQuiz.dataset.stockQuizEnhanced !== "true") {
      stockQuiz.dataset.stockQuizEnhanced = "true";
      const widget = stockQuiz;

      const answers: Record<string, string> = {
        sq1: "a",
        sq2: "a",
        sq3: "a",
        sq4: "a",
        sq5: "a",
      };

      const optionButtons = Array.from(widget.querySelectorAll<HTMLElement>(".stock-quiz-btn"));
      const resultTitle = widget.querySelector<HTMLElement>("#stock-quiz-result-title");
      const resultBadge = widget.querySelector<HTMLElement>("#stock-quiz-result-badge");
      const resultDesc = widget.querySelector<HTMLElement>("#stock-quiz-result-desc");
      const riskScoreEl = widget.querySelector<HTMLElement>("#stock-quiz-score");

      function updateStockQuiz() {
        let riskScore = 0;

        // Q1: Sales & Stock Records
        if (answers.sq1 === "a") riskScore += 25;
        else if (answers.sq1 === "b") riskScore += 25;
        else if (answers.sq1 === "c") riskScore += 0;

        // Q2: When Discovered
        if (answers.sq2 === "a") riskScore += 20;
        else if (answers.sq2 === "b") riskScore += 15;
        else if (answers.sq2 === "c") riskScore += 0;

        // Q3: Multiple Counters / Branches
        if (answers.sq3 === "a") riskScore += 20;
        else if (answers.sq3 === "b") riskScore += 15;
        else if (answers.sq3 === "c") riskScore += 0;

        // Q4: Inward Supplier Shipments
        if (answers.sq4 === "a") riskScore += 20;
        else if (answers.sq4 === "b") riskScore += 10;
        else if (answers.sq4 === "c") riskScore += 0;

        // Q5: Returns & Damages
        if (answers.sq5 === "a") riskScore += 15;
        else if (answers.sq5 === "b") riskScore += 10;
        else if (answers.sq5 === "c") riskScore += 0;

        if (riskScoreEl) riskScoreEl.textContent = `${riskScore}% Confusion Risk`;

        if (riskScore >= 60) {
          if (resultTitle) resultTitle.textContent = "High Inventory Confusion Risk (Critical Action Required)";
          if (resultBadge) {
            resultBadge.textContent = "High Risk • Disconnected Systems";
            resultBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-900 border border-rose-300";
          }
          if (resultDesc) {
            resultDesc.textContent =
              "Your retail store is heavily reliant on manual human memory to update stock registers. This leads directly to duplicate supplier orders, embarrassing customer stockouts, and phantom inventory. Deploying HulmPOS to automate checkout stock deductions will immediately eliminate 90%+ of these errors.";
          }
        } else if (riskScore >= 30) {
          if (resultTitle) resultTitle.textContent = "Moderate Inventory Risk (Partial Blindspots)";
          if (resultBadge) {
            resultBadge.textContent = "Moderate Risk • Needs Unification";
            resultBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300";
          }
          if (resultDesc) {
            resultDesc.textContent =
              "While some transactions are tracked, gaps around supplier inward receiving, returns, or branch transfers are creating stock creep. Moving to a cloud POS system with native multi-location inventory will protect your profit margins.";
          }
        } else {
          if (resultTitle) resultTitle.textContent = "Low Inventory Confusion Risk (Best Practice)";
          if (resultBadge) {
            resultBadge.textContent = "Optimized & Reconciled";
            resultBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300";
          }
          if (resultDesc) {
            resultDesc.textContent =
              "Your processes are well-structured. Continuing with digital barcode scanning and automated cloud inventory management ensures your shelves and reports stay perfectly in sync.";
          }
        }
      }

      optionButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const q = btn.dataset.sq;
          const val = btn.dataset.val;
          if (!q || !val) return;

          answers[q] = val;

          const siblings = widget.querySelectorAll<HTMLElement>(`.stock-quiz-btn[data-sq="${q}"]`);
          siblings.forEach((sib) => {
            if (sib.dataset.val === val) {
              sib.classList.add("border-[#167c70]", "bg-[#167c70]/10", "text-[#0F2A26]", "ring-2", "ring-[#167c70]/20");
              sib.classList.remove("border-[#E4E2DA]", "bg-white", "text-zinc-600");
              const dot = sib.querySelector(".quiz-radio-dot");
              if (dot) dot.classList.replace("border-zinc-300", "border-[#167c70]");
              const inner = sib.querySelector(".quiz-radio-inner");
              if (inner) inner.classList.remove("hidden");
            } else {
              sib.classList.remove("border-[#167c70]", "bg-[#167c70]/10", "text-[#0F2A26]", "ring-2", "ring-[#167c70]/20");
              sib.classList.add("border-[#E4E2DA]", "bg-white", "text-zinc-600");
              const dot = sib.querySelector(".quiz-radio-dot");
              if (dot) dot.classList.replace("border-[#167c70]", "border-zinc-300");
              const inner = sib.querySelector(".quiz-radio-inner");
              if (inner) inner.classList.add("hidden");
            }
          });

          updateStockQuiz();
        });
      });

      updateStockQuiz();
    }

    // =========================================================================
    // 11. Multi-Branch Performance Scorecard & Profit Calculator (Up to 5 Branches)
    // =========================================================================
    const bscWidget = document.querySelector<HTMLElement>(".branch-scorecard-calculator-widget");
    if (bscWidget && bscWidget.dataset.bscEnhanced !== "true") {
      bscWidget.dataset.bscEnhanced = "true";

      type BranchRow = {
        name: string;
        sales: number;
        transactions: number;
        grossProfit: number;
        expenses: number;
        stockValue: number;
        target: number;
      };

      const defaultBranches = (): BranchRow[] => [
        { name: "Branch A (Main)", sales: 3000000, transactions: 2500, grossProfit: 900000, expenses: 400000, stockValue: 1200000, target: 2800000 },
        { name: "Branch B (Second)", sales: 3000000, transactions: 1800, grossProfit: 600000, expenses: 700000, stockValue: 2000000, target: 3200000 },
      ];

      let branches: BranchRow[] = defaultBranches();

      const cardsContainer = bscWidget.querySelector<HTMLElement>("#bsc-branches-container");
      const resultsGrid = bscWidget.querySelector<HTMLElement>("#bsc-results-grid");
      const summaryPanel = bscWidget.querySelector<HTMLElement>("#bsc-summary-panel");
      const countBadge = bscWidget.querySelector<HTMLElement>("#bsc-branch-count-badge");
      const totalSalesEl = bscWidget.querySelector<HTMLElement>("#bsc-total-sales");
      const totalGpEl = bscWidget.querySelector<HTMLElement>("#bsc-total-gp");
      const totalExpEl = bscWidget.querySelector<HTMLElement>("#bsc-total-exp");
      const totalNetEl = bscWidget.querySelector<HTMLElement>("#bsc-total-net");
      const verdictBox = bscWidget.querySelector<HTMLElement>("#bsc-verdict-box");

      const btnAdd = bscWidget.querySelector<HTMLButtonElement>("#bsc-add-branch");
      const btnCompare = bscWidget.querySelector<HTMLButtonElement>("#bsc-compare-btn");
      const btnReset = bscWidget.querySelector<HTMLButtonElement>("#bsc-reset-btn");

      const esc = (s: string) =>
        s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      const fmtRs = (n: number) => {
        const rounded = Math.round(n);
        const sign = rounded < 0 ? "-" : "";
        return `${sign}Rs. ${Math.abs(rounded).toLocaleString()}`;
      };
      const fmtSignedRs = (n: number) => {
        const rounded = Math.round(n);
        if (rounded > 0) return `+Rs. ${rounded.toLocaleString()}`;
        if (rounded < 0) return `-Rs. ${Math.abs(rounded).toLocaleString()}`;
        return "Rs. 0";
      };

      function calculateAndRenderSummary() {
        let totalSales = 0;
        let totalGp = 0;
        let totalExp = 0;

        const computed = branches.map((b, idx) => {
          const sales = Math.max(0, b.sales || 0);
          const tx = Math.max(0, b.transactions || 0);
          const gp = Math.max(0, b.grossProfit || 0);
          const exp = Math.max(0, b.expenses || 0);
          const stock = Math.max(0, b.stockValue || 0);
          const target = Math.max(0, b.target || 0);

          const atv = tx > 0 ? sales / tx : 0;
          const marginPct = sales > 0 ? (gp / sales) * 100 : 0;
          const estOpProfit = gp - exp;
          const targetPct = target > 0 ? (sales / target) * 100 : 0;
          const stockMonths = sales > 0 ? stock / sales : 0;

          totalSales += sales;
          totalGp += gp;
          totalExp += exp;

          return {
            idx,
            name: b.name.trim() || `Branch ${idx + 1}`,
            sales,
            tx,
            gp,
            exp,
            stock,
            target,
            atv,
            marginPct,
            estOpProfit,
            targetPct,
            stockMonths,
          };
        });

        const totalNet = totalGp - totalExp;

        if (countBadge) countBadge.textContent = `${branches.length} Branch${branches.length > 1 ? "es" : ""} Active`;
        if (totalSalesEl) totalSalesEl.textContent = fmtRs(totalSales);
        if (totalGpEl) totalGpEl.textContent = fmtRs(totalGp);
        if (totalExpEl) totalExpEl.textContent = fmtRs(totalExp);
        if (totalNetEl) {
          totalNetEl.textContent = fmtSignedRs(totalNet);
          totalNetEl.className = `block text-base sm:text-lg font-extrabold mt-1 font-mono ${
            totalNet >= 0 ? "text-[#7AE582]" : "text-rose-400"
          }`;
        }

        if (resultsGrid) {
          resultsGrid.innerHTML = computed
            .map((c) => {
              const profitable = c.estOpProfit >= 0;
              const statusBadge = profitable
                ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">Estimated Profit</span>`
                : `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">Estimated Loss</span>`;
              const borderClass = profitable ? "border-emerald-200 bg-emerald-50/30" : "border-rose-300 bg-rose-50/40";
              const profitColor = profitable ? "text-emerald-700" : "text-rose-700";

              return `
                <div class="p-4 rounded-xl border ${borderClass}">
                  <div class="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E4E2DA]">
                    <span class="font-bold text-sm text-[#0F2A26] truncate">${esc(c.name)}</span>
                    ${statusBadge}
                  </div>
                  <div class="grid grid-cols-2 gap-2.5 text-xs">
                    <div class="p-2.5 rounded-lg bg-white border border-[#E4E2DA]">
                      <span class="block text-[10px] uppercase font-bold text-zinc-500">Avg. Transaction</span>
                      <span class="block font-mono font-bold text-sm text-[#0F2A26] mt-0.5">${fmtRs(c.atv)}</span>
                    </div>
                    <div class="p-2.5 rounded-lg bg-white border border-[#E4E2DA]">
                      <span class="block text-[10px] uppercase font-bold text-zinc-500">Gross Margin</span>
                      <span class="block font-mono font-bold text-sm text-[#167c70] mt-0.5">${c.marginPct.toFixed(1)}%</span>
                    </div>
                    <div class="p-2.5 rounded-lg bg-white border border-[#E4E2DA]">
                      <span class="block text-[10px] uppercase font-bold text-zinc-500">Target Achievement</span>
                      <span class="block font-mono font-bold text-sm text-[#0F2A26] mt-0.5">${c.target > 0 ? `${c.targetPct.toFixed(1)}%` : "N/A"}</span>
                    </div>
                    <div class="p-2.5 rounded-lg bg-white border border-[#E4E2DA]">
                      <span class="block text-[10px] uppercase font-bold text-zinc-500">Est. Operating Profit</span>
                      <span class="block font-mono font-extrabold text-sm ${profitColor} mt-0.5">${fmtSignedRs(c.estOpProfit)}</span>
                    </div>
                  </div>
                </div>
              `;
            })
            .join("");
        }

        if (verdictBox && computed.length > 0) {
          const sortedByProfit = [...computed].sort((a, b) => b.estOpProfit - a.estOpProfit);
          const best = sortedByProfit[0];
          const worst = sortedByProfit[sortedByProfit.length - 1];
          const losing = computed.filter((c) => c.estOpProfit < 0);
          const heavyStock = computed.filter((c) => c.stockMonths >= 0.65 && c.sales > 0);

          let summaryHtml = `<p class="font-bold text-[#0F2A26] m-0 mb-1">Scorecard Comparison Verdict:</p><p class="m-0">`;
          if (losing.length > 0) {
            const losingNames = losing.map((l) => `<strong>${esc(l.name)}</strong> (${fmtSignedRs(l.estOpProfit)})`).join(", ");
            summaryHtml += `Alert: ${losingNames} ${losing.length > 1 ? "are" : "is"} currently running at an estimated operating loss even while generating sales. Meanwhile, <strong>${esc(best.name)}</strong> leads profitability at <strong>${fmtSignedRs(best.estOpProfit)}</strong> (${best.marginPct.toFixed(1)}% gross margin). `;
          } else if (computed.length >= 2) {
            summaryHtml += `All ${computed.length} branches show positive estimated operating profit. <strong>${esc(best.name)}</strong> leads at <strong>${fmtSignedRs(best.estOpProfit)}</strong>, while <strong>${esc(worst.name)}</strong> has the lowest profit at <strong>${fmtSignedRs(worst.estOpProfit)}</strong>. `;
          }

          if (heavyStock.length > 0) {
            summaryHtml += `Inventory note: <strong>${esc(heavyStock[0].name)}</strong> carries stock valued at ${(heavyStock[0].stockMonths * 100).toFixed(0)}% of monthly sales; review slow-moving items and branch transfers.`;
          } else {
            summaryHtml += `Review discount rates, rent/payroll ratios, and stock movement weekly to protect margins across every branch.`;
          }
          summaryHtml += `</p>`;
          verdictBox.innerHTML = summaryHtml;
        }

        if (btnAdd) {
          btnAdd.disabled = branches.length >= 5;
          btnAdd.classList.toggle("opacity-50", branches.length >= 5);
          btnAdd.classList.toggle("cursor-not-allowed", branches.length >= 5);
          btnAdd.textContent = branches.length >= 5 ? "Max 5 Branches" : "+ Add Branch";
        }
      }

      function renderBranchInputs() {
        if (!cardsContainer) return;
        cardsContainer.innerHTML = branches
          .map((b, idx) => {
            const canRemove = branches.length > 2;
            return `
              <div class="p-4 sm:p-5 rounded-2xl bg-white border border-[#E4E2DA] shadow-xs space-y-3" data-branch-card="${idx}">
                <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E4E2DA]">
                  <span class="text-xs font-extrabold uppercase tracking-wider text-[#167c70]">Branch ${idx + 1}</span>
                  ${
                    canRemove
                      ? `<button type="button" data-remove-idx="${idx}" class="bsc-remove-btn text-[11px] font-bold text-rose-600 hover:text-rose-800 cursor-pointer">Remove</button>`
                      : `<span class="text-[11px] font-medium text-zinc-400">Required</span>`
                  }
                </div>

                <div>
                  <label class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Branch Name</label>
                  <input type="text" data-idx="${idx}" data-field="name" value="${esc(b.name)}" class="bsc-input w-full px-3 py-2 rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] text-sm font-semibold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Monthly Sales (Rs.)</label>
                    <input type="number" min="0" step="1000" data-idx="${idx}" data-field="sales" value="${b.sales}" class="bsc-input w-full px-3 py-2 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Transactions (Bills)</label>
                    <input type="number" min="0" step="1" data-idx="${idx}" data-field="transactions" value="${b.transactions}" class="bsc-input w-full px-3 py-2 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Gross Profit (Rs.)</label>
                    <input type="number" min="0" step="1000" data-idx="${idx}" data-field="grossProfit" value="${b.grossProfit}" class="bsc-input w-full px-3 py-2 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Operating Expenses (Rs.)</label>
                    <input type="number" min="0" step="1000" data-idx="${idx}" data-field="expenses" value="${b.expenses}" class="bsc-input w-full px-3 py-2 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Stock Value (Rs.)</label>
                    <input type="number" min="0" step="1000" data-idx="${idx}" data-field="stockValue" value="${b.stockValue}" class="bsc-input w-full px-3 py-2 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Sales Target (Rs.)</label>
                    <input type="number" min="0" step="1000" data-idx="${idx}" data-field="target" value="${b.target}" class="bsc-input w-full px-3 py-2 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
                  </div>
                </div>
              </div>
            `;
          })
          .join("");

        cardsContainer.querySelectorAll<HTMLInputElement>(".bsc-input").forEach((input) => {
          input.addEventListener("input", () => {
            const idx = parseInt(input.dataset.idx || "0", 10);
            const field = input.dataset.field as keyof BranchRow;
            if (!branches[idx] || !field) return;
            if (field === "name") {
              branches[idx].name = input.value;
            } else {
              branches[idx][field] = Math.max(0, parseFloat(input.value || "0") || 0);
            }
            calculateAndRenderSummary();
          });
        });

        cardsContainer.querySelectorAll<HTMLButtonElement>(".bsc-remove-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.removeIdx || "-1", 10);
            if (idx >= 0 && branches.length > 2) {
              branches.splice(idx, 1);
              renderBranchInputs();
              calculateAndRenderSummary();
            }
          });
        });
      }

      btnAdd?.addEventListener("click", () => {
        if (branches.length >= 5) return;
        const labels = ["Branch C", "Branch D", "Branch E"];
        const name = labels[branches.length - 2] || `Branch ${branches.length + 1}`;
        branches.push({
          name,
          sales: 1800000,
          transactions: 1400,
          grossProfit: 480000,
          expenses: 360000,
          stockValue: 950000,
          target: 2000000,
        });
        renderBranchInputs();
        calculateAndRenderSummary();
      });

      btnCompare?.addEventListener("click", () => {
        calculateAndRenderSummary();
        summaryPanel?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      btnReset?.addEventListener("click", () => {
        branches = defaultBranches();
        renderBranchInputs();
        calculateAndRenderSummary();
      });

      renderBranchInputs();
      calculateAndRenderSummary();
    }

    // =========================================================================
    // 12. Branch Profit Leak Diagnostic & Monthly Audit Tool
    // =========================================================================
    const bdiagWidget = document.querySelector<HTMLElement>(".branch-profit-leak-diagnostic-widget");
    if (bdiagWidget && bdiagWidget.dataset.bdiagEnhanced !== "true") {
      bdiagWidget.dataset.bdiagEnhanced = "true";

      let activeSymptom = "margin";
      const symptomBtns = Array.from(bdiagWidget.querySelectorAll<HTMLButtonElement>(".bdiag-symptom-btn"));
      const checkboxes = Array.from(bdiagWidget.querySelectorAll<HTMLInputElement>(".bdiag-check"));
      const healthBadge = bdiagWidget.querySelector<HTMLElement>("#bdiag-health-badge");
      const severityPill = bdiagWidget.querySelector<HTMLElement>("#bdiag-severity-pill");
      const diagTitle = bdiagWidget.querySelector<HTMLElement>("#bdiag-diagnosis-title");
      const diagDesc = bdiagWidget.querySelector<HTMLElement>("#bdiag-diagnosis-desc");
      const actionList = bdiagWidget.querySelector<HTMLElement>("#bdiag-action-list");

      const symptomData: Record<string, { title: string; desc: string; actions: string[] }> = {
        margin: {
          title: "Diagnosis: Margin Compression or Expense Overload",
          desc: "Strong top-line revenue with weak profit almost always points to uncontrolled cashier discounting, higher local purchase costs, or fixed rent and payroll outgrowing gross profit.",
          actions: [
            "Audit discount rate % by cashier and enforce POS discount caps.",
            "Compare gross margin % and product mix against your top-performing branch.",
            "Review branch rent, utilities, and shift staffing vs. hourly sales volume.",
          ],
        },
        traffic: {
          title: "Diagnosis: Customer Traffic or Availability Gap",
          desc: "When gross margin stays healthy while revenue shrinks, the branch is protecting prices well but losing repeat visits or failing to keep high-demand SKUs in stock.",
          actions: [
            "Check weekly transaction counts and ATV trends over the last 8 weeks.",
            "Verify top-20 bestsellers are never hitting zero stock at this location.",
            "Run targeted local promotions and review storefront visibility.",
          ],
        },
        overstock: {
          title: "Diagnosis: Deadstock & Working Capital Trap",
          desc: "Rising inventory value paired with flat sales indicates over-purchasing slow SKUs while fast-moving items still run out due to missing cross-branch visibility.",
          actions: [
            "Run a slow-moving stock report to freeze reorders on idle products.",
            "Transfer surplus stock to higher-demand branches before buying more.",
            "Calculate inventory turnover (COGS ÷ Average Inventory) per location.",
          ],
        },
        reporting: {
          title: "Diagnosis: Disconnected Reporting & Reconciliation Gap",
          desc: "Separate spreadsheets, delayed WhatsApp updates, and unrecorded transfers make it impossible to trust branch profit or catch shrinkage early.",
          actions: [
            "Standardize all branches onto one cloud POS with unified product SKUs.",
            "Enforce daily cash & card payment reconciliation at shift close.",
            "Log every inter-branch stock transfer and return inside the POS.",
          ],
        },
      };

      function updateDiagnostic() {
        const checkedCount = checkboxes.filter((cb) => cb.checked).length;
        const pct = Math.round((checkedCount / Math.max(1, checkboxes.length)) * 100);
        if (healthBadge) healthBadge.textContent = `Health Score: ${pct}%`;

        if (severityPill) {
          if (pct >= 78) {
            severityPill.textContent = "Healthy Control Discipline";
            severityPill.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-200 mb-3";
          } else if (pct >= 45) {
            severityPill.textContent = "Moderate Profit-Leak Risk";
            severityPill.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200 mb-3";
          } else {
            severityPill.textContent = "High Profit-Leak Risk";
            severityPill.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-900 border border-rose-200 mb-3";
          }
        }

        const data = symptomData[activeSymptom] || symptomData.margin;
        if (diagTitle) diagTitle.textContent = data.title;
        if (diagDesc) diagDesc.textContent = data.desc;
        if (actionList) {
          actionList.innerHTML = data.actions.map((a) => `<li>${a}</li>`).join("");
        }
      }

      symptomBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSymptom = btn.dataset.symptom || "margin";
          symptomBtns.forEach((s) => {
            if (s === btn) {
              s.className = "bdiag-symptom-btn p-3.5 rounded-xl border-2 border-[#167c70] bg-[#167c70]/10 text-left text-xs sm:text-sm font-bold text-[#0F2A26] cursor-pointer transition-all";
            } else {
              s.className = "bdiag-symptom-btn p-3.5 rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] text-left text-xs sm:text-sm font-bold text-zinc-700 cursor-pointer transition-all";
            }
          });
          updateDiagnostic();
        });
      });

      checkboxes.forEach((cb) => cb.addEventListener("change", updateDiagnostic));
      updateDiagnostic();
    }

    // =========================================================================
    // 13. Remote Shop Daily Closing & Cash Variance Calculator
    // =========================================================================
    const rcalcWidget = document.querySelector<HTMLElement>(".remote-cash-variance-calculator-widget");
    if (rcalcWidget && rcalcWidget.dataset.rcalcEnhanced !== "true") {
      rcalcWidget.dataset.rcalcEnhanced = "true";

      const openingEl = rcalcWidget.querySelector<HTMLInputElement>("#rcalc-opening");
      const cashSalesEl = rcalcWidget.querySelector<HTMLInputElement>("#rcalc-cash-sales");
      const digitalSalesEl = rcalcWidget.querySelector<HTMLInputElement>("#rcalc-digital-sales");
      const expensesEl = rcalcWidget.querySelector<HTMLInputElement>("#rcalc-expenses");
      const withdrawalsEl = rcalcWidget.querySelector<HTMLInputElement>("#rcalc-withdrawals");
      const actualEl = rcalcWidget.querySelector<HTMLInputElement>("#rcalc-actual");

      const outTotalSales = rcalcWidget.querySelector<HTMLElement>("#rcalc-out-total-sales");
      const outExpected = rcalcWidget.querySelector<HTMLElement>("#rcalc-out-expected");
      const outVariance = rcalcWidget.querySelector<HTMLElement>("#rcalc-out-variance");
      const outMonthly = rcalcWidget.querySelector<HTMLElement>("#rcalc-out-monthly");
      const statusBadge = rcalcWidget.querySelector<HTMLElement>("#rcalc-status-badge");
      const verdictBox = rcalcWidget.querySelector<HTMLElement>("#rcalc-verdict-box");
      const presetBtns = Array.from(rcalcWidget.querySelectorAll<HTMLButtonElement>(".rcalc-preset-btn"));

      const fmtPkr = (n: number) => `PKR ${Math.round(Math.abs(n)).toLocaleString()}`;
      const fmtSignedPkr = (n: number) => {
        const r = Math.round(n);
        if (r > 0) return `+PKR ${r.toLocaleString()}`;
        if (r < 0) return `-PKR ${Math.abs(r).toLocaleString()}`;
        return "PKR 0";
      };

      function calculateRemoteCash() {
        const opening = Math.max(0, parseFloat(openingEl?.value || "0") || 0);
        const cashSales = Math.max(0, parseFloat(cashSalesEl?.value || "0") || 0);
        const digitalSales = Math.max(0, parseFloat(digitalSalesEl?.value || "0") || 0);
        const expenses = Math.max(0, parseFloat(expensesEl?.value || "0") || 0);
        const withdrawals = Math.max(0, parseFloat(withdrawalsEl?.value || "0") || 0);
        const actual = Math.max(0, parseFloat(actualEl?.value || "0") || 0);

        const totalSales = cashSales + digitalSales;
        const expected = opening + cashSales - expenses - withdrawals;
        const variance = actual - expected;
        const monthlyImpact = Math.abs(variance) * 26;

        if (outTotalSales) outTotalSales.textContent = fmtPkr(totalSales);
        if (outExpected) outExpected.textContent = fmtPkr(expected);
        if (outVariance) {
          outVariance.textContent = fmtSignedPkr(variance);
          outVariance.className = `block text-base sm:text-lg font-extrabold font-mono mt-0.5 ${
            variance === 0 ? "text-[#7AE582]" : variance < 0 ? "text-rose-400" : "text-amber-300"
          }`;
        }
        if (outMonthly) {
          outMonthly.textContent = variance === 0 ? "PKR 0" : fmtPkr(monthlyImpact);
          outMonthly.className = `block text-base sm:text-lg font-extrabold font-mono mt-0.5 ${
            variance === 0 ? "text-emerald-700" : "text-rose-700"
          }`;
        }

        if (statusBadge && verdictBox) {
          if (variance === 0) {
            statusBadge.textContent = "Drawer Balanced";
            statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800";
            verdictBox.className = "p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950 leading-relaxed";
            verdictBox.innerHTML = `Your physical cash matches the expected closing balance of <strong>${fmtPkr(expected)}</strong> (out of <strong>${fmtPkr(totalSales)}</strong> total sales including digital payments).`;
          } else if (variance < 0) {
            statusBadge.textContent = "Shortage Flagged";
            statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800";
            verdictBox.className = "p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-950 leading-relaxed";
            verdictBox.innerHTML = `Your drawer is short by <strong>${fmtPkr(variance)}</strong>. If this gap repeats across 26 days, it adds up to <strong>${fmtPkr(monthlyImpact)}/month</strong>, far more than HulmPOS Starter (PKR 2,500/mo). Check unrecorded expenses, card payments entered as cash, or undocumented withdrawals.`;
          } else {
            statusBadge.textContent = "Overage Flagged";
            statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800";
            verdictBox.className = "p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed";
            verdictBox.innerHTML = `Your drawer has <strong>${fmtPkr(variance)}</strong> more cash than expected. Common causes include unrecorded cash sales at the counter, a customer bill not entered in the POS, or an opening float miscount.`;
          }
        }
      }

      const presets: Record<string, { opening: number; cashSales: number; digitalSales: number; expenses: number; withdrawals: number; actual: number }> = {
        shortage: { opening: 5000, cashSales: 35000, digitalSales: 25000, expenses: 3000, withdrawals: 0, actual: 34000 },
        balanced: { opening: 5000, cashSales: 42000, digitalSales: 18000, expenses: 2500, withdrawals: 0, actual: 44500 },
        mixed: { opening: 5000, cashSales: 48000, digitalSales: 12000, expenses: 2000, withdrawals: 0, actual: 43000 },
      };

      presetBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = presets[btn.dataset.preset || "shortage"];
          if (!p) return;
          if (openingEl) openingEl.value = String(p.opening);
          if (cashSalesEl) cashSalesEl.value = String(p.cashSales);
          if (digitalSalesEl) digitalSalesEl.value = String(p.digitalSales);
          if (expensesEl) expensesEl.value = String(p.expenses);
          if (withdrawalsEl) withdrawalsEl.value = String(p.withdrawals);
          if (actualEl) actualEl.value = String(p.actual);

          presetBtns.forEach((b) => {
            if (b === btn) {
              b.className = "rcalc-preset-btn px-3 py-1.5 rounded-xl border border-[#167c70] bg-[#167c70] text-white text-xs font-bold transition-colors cursor-pointer";
            } else {
              b.className = "rcalc-preset-btn px-3 py-1.5 rounded-xl border border-[#E4E2DA] bg-white text-zinc-700 hover:border-[#167c70] text-xs font-bold transition-colors cursor-pointer";
            }
          });
          calculateRemoteCash();
        });
      });

      [openingEl, cashSalesEl, digitalSalesEl, expensesEl, withdrawalsEl, actualEl].forEach((el) => {
        el?.addEventListener("input", calculateRemoteCash);
      });
      calculateRemoteCash();
    }

    // =========================================================================
    // 14. Remote Shop Control Readiness Score & HulmPOS Plan Finder
    // =========================================================================
    const rrtWidget = document.querySelector<HTMLElement>(".remote-readiness-tool-widget");
    if (rrtWidget && rrtWidget.dataset.rrtEnhanced !== "true") {
      rrtWidget.dataset.rrtEnhanced = "true";

      const state: Record<string, string> = {
        sales: "call",
        staff: "shared",
        stock: "paper",
        scale: "starter",
      };

      const optBtns = Array.from(rrtWidget.querySelectorAll<HTMLButtonElement>(".rrt-opt-btn"));
      const scoreBadge = rrtWidget.querySelector<HTMLElement>("#rrt-score-badge");
      const riskPill = rrtWidget.querySelector<HTMLElement>("#rrt-risk-pill");
      const headlineEl = rrtWidget.querySelector<HTMLElement>("#rrt-headline");
      const summaryEl = rrtWidget.querySelector<HTMLElement>("#rrt-summary");
      const fixesList = rrtWidget.querySelector<HTMLElement>("#rrt-fixes-list");
      const planPriceEl = rrtWidget.querySelector<HTMLElement>("#rrt-plan-price");
      const planNameEl = rrtWidget.querySelector<HTMLElement>("#rrt-plan-name");
      const planNoteEl = rrtWidget.querySelector<HTMLElement>("#rrt-plan-note");

      const planMap: Record<string, { price: string; name: string; note: string }> = {
        starter: {
          price: "PKR 2,500/mo",
          name: "Starter Plan (1 User • 1 Branch)",
          note: "POS billing, inventory, customer records, reports & FBR integration + 1-month free trial",
        },
        growth: {
          price: "PKR 5,500/mo",
          name: "Growth Plan (5 Users • 2 Branches)",
          note: "Multi-branch visibility and individual staff logins across 2 locations + 1-month free trial",
        },
        business: {
          price: "PKR 11,000/mo",
          name: "Business Plan (10 Users • 5 Branches)",
          note: "Centralized reporting, staff permissions, and stock control for up to 5 shops",
        },
        enterprise: {
          price: "Custom Pricing",
          name: "Enterprise Plan (Unlimited Users & Branches)",
          note: "Tailored multi-branch setup for growing chains across Pakistan",
        },
      };

      function updateReadiness() {
        let score = 10;
        const fixes: string[] = [];

        if (state.sales === "cloud") score += 30;
        else if (state.sales === "excel") {
          score += 15;
          fixes.push("Replace nightly Excel summaries with live cloud POS sales reports.");
        } else {
          fixes.push("Stop relying on phone calls or WhatsApp estimates for daily sales totals.");
        }

        if (state.staff === "roles") score += 30;
        else if (state.staff === "basic") {
          score += 15;
          fixes.push("Give every cashier and manager an individual account with role permissions.");
        } else {
          fixes.push("Eliminate shared logins so every transaction maps to a specific employee.");
        }

        if (state.stock === "auto") score += 30;
        else if (state.stock === "manual") {
          score += 15;
          fixes.push("Connect checkout billing directly to inventory instead of updating sheets later.");
        } else {
          fixes.push("Move product catalogue and supplier purchases off paper into digital stock records.");
        }

        if (fixes.length === 0) {
          fixes.push("Review daily cash reconciliation and branch-wise reports consistently each week.");
          fixes.push("Audit slow-moving SKUs monthly to keep working capital free.");
        }

        if (scoreBadge) scoreBadge.textContent = `Readiness: ${score}%`;

        if (riskPill && headlineEl && summaryEl) {
          if (score >= 80) {
            riskPill.textContent = "Remote-Ready Operations";
            riskPill.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 mb-3";
            headlineEl.textContent = "Strong Visibility When You Are Away";
            summaryEl.textContent = "Your shop workflows are structured for remote oversight. Keep enforcing daily cash closing and periodic physical stock counts so system records stay accurate.";
          } else if (score >= 50) {
            riskPill.textContent = "Partial Visibility (Gaps Exist)";
            riskPill.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 mb-3";
            headlineEl.textContent = "Manual Delays Are Slowing Decisions";
            summaryEl.textContent = "You have some structure, but manual spreadsheets or shared logins still create blind spots when you cannot visit the shop in person.";
          } else {
            riskPill.textContent = "High Blind-Spot Risk";
            riskPill.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200 mb-3";
            headlineEl.textContent = "Your Shop Still Depends on Manual Reporting";
            summaryEl.textContent = "Verbal updates, paper stock logs, and shared counter access leave you guessing on sales, cash variance, and stock availability whenever you step away.";
          }
        }

        if (fixesList) {
          fixesList.innerHTML = fixes.map((f) => `<li>${f}</li>`).join("");
        }

        const plan = planMap[state.scale] || planMap.starter;
        if (planPriceEl) planPriceEl.textContent = plan.price;
        if (planNameEl) planNameEl.textContent = plan.name;
        if (planNoteEl) planNoteEl.textContent = plan.note;
      }

      optBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const rq = btn.dataset.rq;
          const rval = btn.dataset.rval;
          if (!rq || !rval) return;
          state[rq] = rval;

          const siblings = rrtWidget.querySelectorAll<HTMLButtonElement>(`.rrt-opt-btn[data-rq="${rq}"]`);
          siblings.forEach((sib) => {
            if (sib === btn) {
              sib.className = "rrt-opt-btn p-3 rounded-xl border-2 border-[#167c70] bg-[#167c70]/10 text-left text-xs font-bold text-[#0F2A26] cursor-pointer";
            } else {
              sib.className = "rrt-opt-btn p-3 rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] text-left text-xs font-bold text-zinc-700 cursor-pointer";
            }
          });
          updateReadiness();
        });
      });

      updateReadiness();
    }

    // =========================================================================
    // 15. Cloud POS Animated Retail Sale & Stock Sync Demo
    // =========================================================================
    const cloudDemo = document.querySelector<HTMLElement>(".cloud-pos-demo-widget");
    if (cloudDemo && cloudDemo.dataset.demoEnhanced !== "true") {
      cloudDemo.dataset.demoEnhanced = "true";
      const ac = new AbortController();

      const stepBtns = Array.from(cloudDemo.querySelectorAll<HTMLButtonElement>("[data-cpd-step]"));
      const outEl = cloudDemo.querySelector<HTMLElement>("#cpd-out");
      const playBtn = cloudDemo.querySelector<HTMLButtonElement>("#cpd-play");
      const playLabel = cloudDemo.querySelector<HTMLElement>("#cpd-play-label");
      const stepBadge = cloudDemo.querySelector<HTMLElement>("#cpd-step-badge");
      const nodes = [0, 1, 2].map((n) => cloudDemo.querySelector<HTMLElement>(`#cpd-n${n}`));
      const n0Sub = cloudDemo.querySelector<HTMLElement>("#cpd-n0-sub");
      const n1Sub = cloudDemo.querySelector<HTMLElement>("#cpd-n1-sub");
      const n2Sub = cloudDemo.querySelector<HTMLElement>("#cpd-n2-sub");

      const receiptHtml = `
        <div class="hulm-receipt-slot" aria-hidden="true"><div class="hulm-receipt-slot-bar"></div></div>
        <div class="hulm-receipt-slip">
          <div class="text-center border-b border-dashed border-[#cfd5d2] pb-1.5 mb-2">
            <strong class="block text-sm tracking-wide text-[#0F2A26]">YOUR STORE</strong>
            <span class="text-[11px] text-zinc-500">Invoice #1042</span>
          </div>
          <div class="flex justify-between"><span>Shirt M &times; 1</span><span>2,200</span></div>
          <div class="flex justify-between"><span>Socks &times; 2</span><span>600</span></div>
          <div class="border-t border-dashed border-[#cfd5d2] mt-2 pt-1.5 flex justify-between font-bold text-[#0F2A26]">
            <span>TOTAL</span><span>PKR 2,800</span>
          </div>
          <div class="text-[11px] text-zinc-600 mt-1 flex justify-between">
            <span>Paid: Card</span><span class="text-[#167c70] font-semibold">Thank you!</span>
          </div>
        </div>
      `;

      const stepsData = [
        {
          node: 0,
          eyebrow: "Step 1 • Counter Setup",
          pill: "Shirt M: 12 pcs",
          title: "Stock arrives",
          body: "Add the item once with barcode, size and price. Shirt M: <strong>12 pieces</strong>.",
          subs: ["12 in stock", "Ready to sync", "Live view"],
          extra: "",
        },
        {
          node: 0,
          eyebrow: "Step 2 • Barcode Billing",
          pill: "Cart: PKR 2,800",
          title: "Scan the barcode",
          body: "Beep. Shirt M, PKR 2,200, appears on the bill alongside Socks &times; 2 (PKR 600).",
          subs: ["Scanning bill", "Ready to sync", "Live view"],
          extra: "",
        },
        {
          node: 0,
          eyebrow: "Step 3 • Payment",
          pill: "Card Selected",
          title: "Take payment",
          body: "Total PKR 2,800. Choose cash, card or mobile payment.",
          subs: ["PKR 2,800 paid", "Ready to sync", "Live view"],
          extra: "",
        },
        {
          node: 0,
          eyebrow: "Step 4 • Invoice",
          pill: "Invoice #1042",
          title: "Issue the invoice",
          body: "Print it or share it.",
          subs: ["Receipt issued", "Ready to sync", "Live view"],
          extra: receiptHtml,
        },
        {
          node: 1,
          eyebrow: "Step 5 • Cloud Sync",
          pill: "12 &rarr; 11 pcs",
          title: "Stock updates itself",
          body: "Shirt M: 12 &rarr; <strong>11 pieces</strong>. The sale is saved online.",
          subs: ["11 in stock", "Synced online", "Updating..."],
          extra: "",
        },
        {
          node: 2,
          eyebrow: "Step 6 • Owner Report",
          pill: "Live Dashboard",
          title: "You see it on your phone",
          body: "Today&rsquo;s sales, best sellers and low stock, without calling the shop.",
          subs: ["11 in stock", "Backup saved", "PKR 2,800 today"],
          extra: "",
        },
      ];

      let activeIdx = 0;
      let timerId: ReturnType<typeof setInterval> | null = null;

      function renderStep(idx: number) {
        activeIdx = idx;
        const s = stepsData[idx];
        if (!s) return;

        if (stepBadge) stepBadge.textContent = `Step ${idx + 1} / ${stepsData.length}`;

        stepBtns.forEach((btn, j) => {
          const isCurrent = j === idx;
          btn.setAttribute("aria-pressed", String(isCurrent));
          btn.classList.toggle("is-active", isCurrent);
        });

        nodes.forEach((nodeEl, n) => {
          nodeEl?.classList.toggle("is-on", n === s.node);
        });

        if (n0Sub) n0Sub.textContent = s.subs[0];
        if (n1Sub) n1Sub.textContent = s.subs[1];
        if (n2Sub) n2Sub.textContent = s.subs[2];

        if (outEl) {
          outEl.innerHTML = `
            <div class="cpd-stage-panel rounded-xl border border-[#167c70]/20 bg-[#F0FDF9] p-4 sm:p-5">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span class="text-xs font-bold uppercase tracking-wider text-[#167c70]">${s.eyebrow}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#0F2A26] text-[#7AE582]">${s.pill}</span>
              </div>
              <h4 class="text-base sm:text-lg font-bold text-[#0F2A26] mt-0 mb-1">${s.title}</h4>
              <p class="text-sm text-zinc-700 m-0">${s.body}</p>
              ${s.extra}
            </div>
          `;
        }
      }

      function stopDemo() {
        if (timerId !== null) {
          clearInterval(timerId);
          timerId = null;
        }
        cloudDemo?.classList.add("is-paused");
        if (playLabel) playLabel.textContent = "Play demo";
      }

      function startDemo() {
        stopDemo();
        cloudDemo?.classList.remove("is-paused");
        if (playLabel) playLabel.textContent = "Pause demo";
        timerId = setInterval(() => {
          renderStep((activeIdx + 1) % stepsData.length);
        }, 2800);
      }

      stepBtns.forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            const idx = parseInt(btn.dataset.cpdStep || "0", 10);
            stopDemo();
            renderStep(Number.isNaN(idx) ? 0 : idx);
          },
          { signal: ac.signal }
        );
      });

      playBtn?.addEventListener(
        "click",
        () => {
          if (timerId !== null) stopDemo();
          else startDemo();
        },
        { signal: ac.signal }
      );

      renderStep(0);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        stopDemo();
      } else {
        startDemo();
      }

      cleanups.push(() => {
        stopDemo();
        ac.abort();
        delete cloudDemo.dataset.demoEnhanced;
      });
    }

    // =========================================================================
    // 16. Hulm POS PKR Plan Pricing Calculator
    // =========================================================================
    const hpcWidget = document.querySelector<HTMLElement>(".hulm-pricing-calculator-widget");
    if (hpcWidget && hpcWidget.dataset.hpcEnhanced !== "true") {
      hpcWidget.dataset.hpcEnhanced = "true";
      const ac = new AbortController();

      const uInput = hpcWidget.querySelector<HTMLInputElement>("#hpc-u");
      const bInput = hpcWidget.querySelector<HTMLInputElement>("#hpc-b");
      const uValBadge = hpcWidget.querySelector<HTMLElement>("#hpc-uv-badge");
      const bValBadge = hpcWidget.querySelector<HTMLElement>("#hpc-bv-badge");
      const capPill = hpcWidget.querySelector<HTMLElement>("#hpc-capacity-pill");
      const planEl = hpcWidget.querySelector<HTMLElement>("#hpc-plan");
      const planSubEl = hpcWidget.querySelector<HTMLElement>("#hpc-plan-sub");
      const featuresEl = hpcWidget.querySelector<HTMLElement>("#hpc-features");
      const goLink = hpcWidget.querySelector<HTMLAnchorElement>("#hpc-go");
      const tierPills = Array.from(hpcWidget.querySelectorAll<HTMLElement>("[data-tier-pill]"));

      const tierDetails: Record<
        string,
        {
          label: string;
          capacity: string;
          href: string;
          cta: string;
          features: string[];
        }
      > = {
        starter: {
          label: "Starter: PKR 2,500/month",
          capacity: "1 user • 1 branch",
          href: "https://app.hulmsolutions.com/Register?plan=starter",
          cta: "Start free trial →",
          features: [
            "POS billing & cash management",
            "Basic inventory & sales reports",
            "FBR integration & offline billing",
          ],
        },
        growth: {
          label: "Growth: PKR 5,500/month",
          capacity: "Up to 5 users • 2 branches",
          href: "https://app.hulmsolutions.com/Register?plan=growth",
          cta: "Start free trial →",
          features: [
            "Everything in Starter, up to 2 shops",
            "CRM, loyalty & customer records",
            "Vendors, purchase orders & order workflows",
          ],
        },
        business: {
          label: "Business: PKR 11,000/month",
          capacity: "Up to 10 users • 5 branches",
          href: "https://app.hulmsolutions.com/Register?plan=business",
          cta: "Start free trial →",
          features: [
            "Everything in Growth, up to 5 branches",
            "Accounting dashboards & automation",
            "API integrations & multi-branch view",
          ],
        },
        enterprise: {
          label: "Enterprise: ask for a quote",
          capacity: "Tailored users & branches",
          href: "/contact/?plan=enterprise",
          cta: "Ask for a quote →",
          features: [
            "Custom rollout across 6+ branches or 11+ staff",
            "Dedicated account manager & SLA options",
            "Custom module development & onboarding",
          ],
        },
      };

      function setSliderFill(input: HTMLInputElement | null) {
        if (!input) return;
        const min = parseFloat(input.min || "1");
        const max = parseFloat(input.max || "100");
        const val = parseFloat(input.value || String(min));
        const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
        input.style.setProperty("--range-pct", `${pct}%`);
      }

      function updateHpcPricing() {
        const u = Math.max(1, parseInt(uInput?.value || "1", 10) || 1);
        const b = Math.max(1, parseInt(bInput?.value || "1", 10) || 1);

        setSliderFill(uInput);
        setSliderFill(bInput);

        if (uValBadge) {
          uValBadge.innerHTML = `<span id="hpc-uv">${u}</span>&nbsp;${u === 1 ? "user" : "users"}`;
        }
        if (bValBadge) {
          bValBadge.innerHTML = `<span id="hpc-bv">${b}</span>&nbsp;${b === 1 ? "branch" : "branches"}`;
        }

        const key =
          u <= 1 && b <= 1
            ? "starter"
            : u <= 5 && b <= 2
              ? "growth"
              : u <= 10 && b <= 5
                ? "business"
                : "enterprise";

        const tier = tierDetails[key];
        if (planEl) planEl.textContent = tier.label;
        if (capPill) capPill.textContent = tier.capacity;
        if (planSubEl) {
          planSubEl.textContent = `Sized for ${u} staff ${u === 1 ? "login" : "logins"} across ${b} ${b === 1 ? "branch" : "branches"}.`;
        }
        if (featuresEl) {
          featuresEl.innerHTML = tier.features
            .map(
              (f) =>
                `<li class="flex items-start gap-2 !text-white/90"><span class="text-[#7AE582] font-bold">&check;</span><span>${f}</span></li>`
            )
            .join("");
        }
        if (goLink) {
          goLink.href = tier.href;
          goLink.textContent = tier.cta;
        }

        tierPills.forEach((pill) => {
          pill.classList.toggle("is-active", pill.dataset.tierPill === key);
        });
      }

      uInput?.addEventListener("input", updateHpcPricing, { signal: ac.signal });
      bInput?.addEventListener("input", updateHpcPricing, { signal: ac.signal });
      updateHpcPricing();

      cleanups.push(() => {
        ac.abort();
        delete hpcWidget.dataset.hpcEnhanced;
      });
    }

    // =========================================================================
    // 17. Supplier Purchase-to-Stock & Weighted Average Valuation Calculator
    // =========================================================================
    const ssvcWidget = document.querySelector<HTMLElement>(".supplier-stock-valuation-calculator-widget");
    if (ssvcWidget && ssvcWidget.dataset.ssvcEnhanced !== "true") {
      ssvcWidget.dataset.ssvcEnhanced = "true";
      const ac = new AbortController();

      const inOpening = ssvcWidget.querySelector<HTMLInputElement>("#ssvc-opening");
      const inOpeningCost = ssvcWidget.querySelector<HTMLInputElement>("#ssvc-opening-cost");
      const inOrdered = ssvcWidget.querySelector<HTMLInputElement>("#ssvc-ordered");
      const inReceived = ssvcWidget.querySelector<HTMLInputElement>("#ssvc-received");
      const inDamaged = ssvcWidget.querySelector<HTMLInputElement>("#ssvc-damaged");
      const inPurchaseCost = ssvcWidget.querySelector<HTMLInputElement>("#ssvc-purchase-cost");
      const inSold = ssvcWidget.querySelector<HTMLInputElement>("#ssvc-sold");
      const inPhysical = ssvcWidget.querySelector<HTMLInputElement>("#ssvc-physical");

      const outAccepted = ssvcWidget.querySelector<HTMLElement>("#ssvc-out-accepted");
      const outShort = ssvcWidget.querySelector<HTMLElement>("#ssvc-out-short");
      const outClosing = ssvcWidget.querySelector<HTMLElement>("#ssvc-out-closing");
      const outVariance = ssvcWidget.querySelector<HTMLElement>("#ssvc-out-variance");
      const outWeightedCost = ssvcWidget.querySelector<HTMLElement>("#ssvc-out-weighted-cost");
      const outStockValue = ssvcWidget.querySelector<HTMLElement>("#ssvc-out-stock-value");
      const outDamagedValue = ssvcWidget.querySelector<HTMLElement>("#ssvc-out-damaged-value");
      const statusBadge = ssvcWidget.querySelector<HTMLElement>("#ssvc-status-badge");
      const diagnosisBox = ssvcWidget.querySelector<HTMLElement>("#ssvc-diagnosis-box");
      const presetBtns = Array.from(ssvcWidget.querySelectorAll<HTMLButtonElement>(".ssvc-preset-btn"));

      const fmtNum = (n: number) => Math.round(n).toLocaleString();
      const fmtRs = (n: number) => `Rs. ${Math.round(n).toLocaleString()}`;

      function calculateSupplierStock() {
        const opening = Math.max(0, parseFloat(inOpening?.value || "0") || 0);
        const openingCost = Math.max(0, parseFloat(inOpeningCost?.value || "0") || 0);
        const ordered = Math.max(0, parseFloat(inOrdered?.value || "0") || 0);
        const received = Math.max(0, parseFloat(inReceived?.value || "0") || 0);
        const damaged = Math.min(received, Math.max(0, parseFloat(inDamaged?.value || "0") || 0));
        const purchaseCost = Math.max(0, parseFloat(inPurchaseCost?.value || "0") || 0);
        const sold = Math.max(0, parseFloat(inSold?.value || "0") || 0);
        const physical = Math.max(0, parseFloat(inPhysical?.value || "0") || 0);

        const accepted = Math.max(0, received - damaged);
        const notDelivered = Math.max(0, ordered - received);
        const closing = opening + accepted - sold;
        const variance = physical - closing;

        const totalUnitsForAvg = opening + accepted;
        const totalPoolCost = opening * openingCost + accepted * purchaseCost;
        const weightedAvgCost =
          totalUnitsForAvg > 0
            ? totalPoolCost / totalUnitsForAvg
            : purchaseCost > 0
              ? purchaseCost
              : openingCost;

        const remainingValue = Math.max(0, closing) * weightedAvgCost;
        const damagedValue = damaged * purchaseCost;

        if (outAccepted) outAccepted.textContent = `${fmtNum(accepted)} units`;
        if (outShort) outShort.textContent = `${fmtNum(notDelivered)} units`;
        if (outClosing) outClosing.textContent = `${fmtNum(closing)} units`;
        if (outWeightedCost) outWeightedCost.textContent = `Rs. ${weightedAvgCost.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
        if (outStockValue) outStockValue.textContent = fmtRs(remainingValue);
        if (outDamagedValue) outDamagedValue.textContent = fmtRs(damagedValue);

        if (outVariance) {
          if (variance === 0) {
            outVariance.textContent = "0 units (Matched)";
            outVariance.className = "block text-base sm:text-lg font-extrabold text-[#7AE582] font-mono mt-0.5";
          } else if (variance < 0) {
            outVariance.textContent = `-${fmtNum(Math.abs(variance))} units short`;
            outVariance.className = "block text-base sm:text-lg font-extrabold text-rose-400 font-mono mt-0.5";
          } else {
            outVariance.textContent = `+${fmtNum(variance)} units over`;
            outVariance.className = "block text-base sm:text-lg font-extrabold text-amber-300 font-mono mt-0.5";
          }
        }

        if (statusBadge && diagnosisBox) {
          const alerts: string[] = [];
          if (notDelivered > 0) alerts.push(`${fmtNum(notDelivered)} ordered units were not delivered`);
          if (damaged > 0) alerts.push(`${fmtNum(damaged)} damaged units (${fmtRs(damagedValue)}) must stay separated from saleable stock`);

          if (variance === 0 && notDelivered === 0 && damaged === 0) {
            statusBadge.textContent = "100% Reconciled";
            statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800";
            diagnosisBox.className = "p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950 leading-relaxed";
            diagnosisBox.innerHTML = `Your physical count (<strong>${fmtNum(physical)} units</strong>) matches expected closing saleable stock (<strong>${fmtNum(closing)} units</strong>) at a weighted average cost of <strong>Rs. ${weightedAvgCost.toLocaleString(undefined, { maximumFractionDigits: 2 })}/unit</strong> (total inventory value: <strong>${fmtRs(remainingValue)}</strong>).`;
          } else if (variance < 0) {
            statusBadge.textContent = `${fmtNum(Math.abs(variance))}-Unit Shortage`;
            statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800";
            diagnosisBox.className = "p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-950 leading-relaxed";
            const gapRs = Math.abs(variance) * weightedAvgCost;
            diagnosisBox.innerHTML = `Your system expects <strong>${fmtNum(closing)} saleable units</strong>, but only <strong>${fmtNum(physical)} units</strong> are on the shelf — a <strong>${fmtNum(Math.abs(variance))}-unit gap (${fmtRs(gapRs)})</strong> to investigate (unrecorded sales, unlogged damage, transfer, or counting mistake).${alerts.length ? ` Also note: ${alerts.join("; ")}.` : ""}`;
          } else if (variance > 0) {
            statusBadge.textContent = `+${fmtNum(variance)}-Unit Overage`;
            statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800";
            diagnosisBox.className = "p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed";
            diagnosisBox.innerHTML = `Physical shelf count (<strong>${fmtNum(physical)}</strong>) is <strong>${fmtNum(variance)} units higher</strong> than your record (<strong>${fmtNum(closing)}</strong>). Check whether an earlier purchase was received onto shelves without being entered into stock, or if a customer return wasn't logged.`;
          } else {
            statusBadge.textContent = "Delivery Adjustment Needed";
            statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800";
            diagnosisBox.className = "p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed";
            diagnosisBox.innerHTML = `Physical count matches closing saleable stock (<strong>${fmtNum(closing)} units</strong>), but ${alerts.join(" and ")}. Resolve missing or damaged items with the supplier before finalizing payment.`;
          }
        }
      }

      const ssvcPresets: Record<
        string,
        {
          opening: number;
          openingCost: number;
          ordered: number;
          received: number;
          damaged: number;
          purchaseCost: number;
          sold: number;
          physical: number;
        }
      > = {
        "blog-example": {
          opening: 20,
          openingCost: 500,
          ordered: 100,
          received: 100,
          damaged: 2,
          purchaseCost: 500,
          sold: 35,
          physical: 78,
        },
        "abc-delivery": {
          opening: 0,
          openingCost: 0,
          ordered: 100,
          received: 96,
          damaged: 2,
          purchaseCost: 628,
          sold: 14,
          physical: 80,
        },
        "weighted-avg": {
          opening: 50,
          openingCost: 500,
          ordered: 50,
          received: 50,
          damaged: 0,
          purchaseCost: 550,
          sold: 40,
          physical: 60,
        },
      };

      presetBtns.forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            const p = ssvcPresets[btn.dataset.ssvcPreset || "blog-example"];
            if (!p) return;
            if (inOpening) inOpening.value = String(p.opening);
            if (inOpeningCost) inOpeningCost.value = String(p.openingCost);
            if (inOrdered) inOrdered.value = String(p.ordered);
            if (inReceived) inReceived.value = String(p.received);
            if (inDamaged) inDamaged.value = String(p.damaged);
            if (inPurchaseCost) inPurchaseCost.value = String(p.purchaseCost);
            if (inSold) inSold.value = String(p.sold);
            if (inPhysical) inPhysical.value = String(p.physical);

            presetBtns.forEach((b) => {
              if (b === btn) {
                b.className = "ssvc-preset-btn px-3 py-1.5 rounded-xl border border-[#167c70] bg-[#167c70] text-white text-xs font-bold transition-colors cursor-pointer";
              } else {
                b.className = "ssvc-preset-btn px-3 py-1.5 rounded-xl border border-[#E4E2DA] bg-white text-zinc-700 hover:border-[#167c70] text-xs font-bold transition-colors cursor-pointer";
              }
            });
            calculateSupplierStock();
          },
          { signal: ac.signal }
        );
      });

      [inOpening, inOpeningCost, inOrdered, inReceived, inDamaged, inPurchaseCost, inSold, inPhysical].forEach((el) => {
        el?.addEventListener("input", calculateSupplierStock, { signal: ac.signal });
      });

      calculateSupplierStock();

      cleanups.push(() => {
        ac.abort();
        delete ssvcWidget.dataset.ssvcEnhanced;
      });
    }

    // =========================================================================
    // 18. 7-Step Goods Receiving (GRN) & Supplier Invoice Audit Tool
    // =========================================================================
    const grnWidget = document.querySelector<HTMLElement>(".grn-invoice-audit-widget");
    if (grnWidget && grnWidget.dataset.grnEnhanced !== "true") {
      grnWidget.dataset.grnEnhanced = "true";
      const ac = new AbortController();

      const stepCheckboxes = Array.from(grnWidget.querySelectorAll<HTMLInputElement>(".grn-step-cb"));
      const stepScorePill = grnWidget.querySelector<HTMLElement>("#grn-score-pill");
      const rows = Array.from(grnWidget.querySelectorAll<HTMLElement>("[data-grn-row]"));
      const outTotOrdered = grnWidget.querySelector<HTMLElement>("#grn-tot-ordered");
      const outTotReceived = grnWidget.querySelector<HTMLElement>("#grn-tot-received");
      const outTotAccepted = grnWidget.querySelector<HTMLElement>("#grn-tot-accepted");
      const outTotDamaged = grnWidget.querySelector<HTMLElement>("#grn-tot-damaged");
      const outTotShort = grnWidget.querySelector<HTMLElement>("#grn-tot-short");
      const outTotInvoiced = grnWidget.querySelector<HTMLElement>("#grn-tot-invoiced");
      const outGapUnits = grnWidget.querySelector<HTMLElement>("#grn-out-gap-units");
      const outGapRs = grnWidget.querySelector<HTMLElement>("#grn-out-gap-rs");
      const outVerdictBadge = grnWidget.querySelector<HTMLElement>("#grn-verdict-badge");
      const outVerdictText = grnWidget.querySelector<HTMLElement>("#grn-verdict-text");
      const presetBtns = Array.from(grnWidget.querySelectorAll<HTMLButtonElement>(".grn-preset-btn"));
      const copyBtn = grnWidget.querySelector<HTMLButtonElement>("#grn-copy-claim");
      const copyFeedback = grnWidget.querySelector<HTMLElement>("#grn-copy-feedback");

      let latestClaimText = "";

      function updateChecklistScore() {
        const checkedCount = stepCheckboxes.filter((cb) => cb.checked).length;
        if (stepScorePill) {
          stepScorePill.textContent = `${checkedCount} / ${stepCheckboxes.length} Receiving Steps Verified`;
          if (checkedCount === stepCheckboxes.length) {
            stepScorePill.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200";
          } else {
            stepScorePill.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200";
          }
        }
      }

      function updateGrnAudit() {
        let totOrd = 0;
        let totRec = 0;
        let totAcc = 0;
        let totDmg = 0;
        let totShort = 0;
        let totInv = 0;
        let totInvoicedRs = 0;
        let totAcceptedRs = 0;
        const claimLines: string[] = [];

        rows.forEach((row) => {
          const itemName = row.dataset.itemName || "Product";
          const ordEl = row.querySelector<HTMLInputElement>(".grn-in-ord");
          const recEl = row.querySelector<HTMLInputElement>(".grn-in-rec");
          const dmgEl = row.querySelector<HTMLInputElement>(".grn-in-dmg");
          const invEl = row.querySelector<HTMLInputElement>(".grn-in-inv");
          const costEl = row.querySelector<HTMLInputElement>(".grn-in-cost");

          const accCell = row.querySelector<HTMLElement>(".grn-cell-acc");
          const shortCell = row.querySelector<HTMLElement>(".grn-cell-short");

          const ord = Math.max(0, parseInt(ordEl?.value || "0", 10) || 0);
          const rec = Math.max(0, parseInt(recEl?.value || "0", 10) || 0);
          const dmg = Math.min(rec, Math.max(0, parseInt(dmgEl?.value || "0", 10) || 0));
          const inv = Math.max(0, parseInt(invEl?.value || "0", 10) || 0);
          const cost = Math.max(0, parseFloat(costEl?.value || "0") || 0);

          const acc = Math.max(0, rec - dmg);
          const shortQty = Math.max(0, ord - rec);
          const rowGap = inv - acc;

          totOrd += ord;
          totRec += rec;
          totAcc += acc;
          totDmg += dmg;
          totShort += shortQty;
          totInv += inv;
          totInvoicedRs += inv * cost;
          totAcceptedRs += acc * cost;

          if (accCell) accCell.textContent = String(acc);
          if (shortCell) shortCell.textContent = String(shortQty);

          if (rowGap !== 0 || dmg > 0 || shortQty > 0) {
            claimLines.push(
              `- ${itemName}: Invoiced ${inv}, Received ${rec}, Damaged ${dmg}, Accepted ${acc} (Difference: ${rowGap} units / Rs. ${Math.round(Math.abs(rowGap) * cost).toLocaleString()})`
            );
          }
        });

        const gapUnits = totInv - totAcc;
        const gapRs = totInvoicedRs - totAcceptedRs;

        if (outTotOrdered) outTotOrdered.textContent = String(totOrd);
        if (outTotReceived) outTotReceived.textContent = String(totRec);
        if (outTotAccepted) outTotAccepted.textContent = String(totAcc);
        if (outTotDamaged) outTotDamaged.textContent = String(totDmg);
        if (outTotShort) outTotShort.textContent = String(totShort);
        if (outTotInvoiced) outTotInvoiced.textContent = String(totInv);

        if (outGapUnits) {
          outGapUnits.textContent = gapUnits === 0 ? "0 units" : `${gapUnits > 0 ? gapUnits : Math.abs(gapUnits)} units`;
        }
        if (outGapRs) {
          outGapRs.textContent = `Rs. ${Math.round(Math.abs(gapRs)).toLocaleString()}`;
        }

        if (outVerdictBadge && outVerdictText) {
          if (gapUnits === 0 && totDmg === 0 && totShort === 0) {
            outVerdictBadge.textContent = "Verified — Safe to Approve Payment";
            outVerdictBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200";
            outVerdictText.innerHTML = `All <strong>${totAcc} accepted units</strong> match your Purchase Order and Supplier Invoice (<strong>Rs. ${Math.round(totAcceptedRs).toLocaleString()}</strong>).`;
          } else {
            outVerdictBadge.textContent = `${Math.abs(gapUnits)}-Unit Invoice Discrepancy — Resolve Before Paying`;
            outVerdictBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200";
            outVerdictText.innerHTML = `Supplier invoiced <strong>${totInv} units (Rs. ${Math.round(totInvoicedRs).toLocaleString()})</strong>, but only <strong>${totAcc} saleable units (Rs. ${Math.round(totAcceptedRs).toLocaleString()})</strong> were accepted (${totShort} short, ${totDmg} damaged). Hold payment and request a credit note, replacement, or corrected invoice for <strong>Rs. ${Math.round(Math.abs(gapRs)).toLocaleString()}</strong>.`;
          }
        }

        latestClaimText =
          claimLines.length > 0
            ? `Goods Receiving Verification Note:\nOrdered: ${totOrd} | Physically Received: ${totRec} | Accepted: ${totAcc} | Damaged: ${totDmg} | Invoiced: ${totInv}\n\nDiscrepancy Breakdown:\n${claimLines.join("\n")}\n\nTotal Difference: ${gapUnits} units (Rs. ${Math.round(Math.abs(gapRs)).toLocaleString()}). Please issue a credit note, replacement, or corrected invoice.`
            : `Goods Receiving Verification Note:\nAll ${totAcc} units received and accepted in full (Total Value: Rs. ${Math.round(totAcceptedRs).toLocaleString()}). Approved for payment.`;
      }

      const grnPresets: Record<string, Array<{ ord: number; rec: number; dmg: number; inv: number; cost: number }>> = {
        abc: [
          { ord: 40, rec: 40, dmg: 0, inv: 40, cost: 550 },
          { ord: 30, rec: 28, dmg: 1, inv: 30, cost: 1200 },
          { ord: 30, rec: 28, dmg: 1, inv: 30, cost: 160 },
        ],
        matched: [
          { ord: 40, rec: 40, dmg: 0, inv: 40, cost: 550 },
          { ord: 30, rec: 30, dmg: 0, inv: 30, cost: 1200 },
          { ord: 30, rec: 30, dmg: 0, inv: 30, cost: 160 },
        ],
      };

      presetBtns.forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            const pList = grnPresets[btn.dataset.grnPreset || "abc"];
            if (!pList) return;
            rows.forEach((row, idx) => {
              const item = pList[idx];
              if (!item) return;
              const ordEl = row.querySelector<HTMLInputElement>(".grn-in-ord");
              const recEl = row.querySelector<HTMLInputElement>(".grn-in-rec");
              const dmgEl = row.querySelector<HTMLInputElement>(".grn-in-dmg");
              const invEl = row.querySelector<HTMLInputElement>(".grn-in-inv");
              const costEl = row.querySelector<HTMLInputElement>(".grn-in-cost");
              if (ordEl) ordEl.value = String(item.ord);
              if (recEl) recEl.value = String(item.rec);
              if (dmgEl) dmgEl.value = String(item.dmg);
              if (invEl) invEl.value = String(item.inv);
              if (costEl) costEl.value = String(item.cost);
            });
            presetBtns.forEach((b) => {
              if (b === btn) {
                b.className = "grn-preset-btn px-3 py-1.5 rounded-xl border border-[#167c70] bg-[#167c70] text-white text-xs font-bold transition-colors cursor-pointer";
              } else {
                b.className = "grn-preset-btn px-3 py-1.5 rounded-xl border border-[#E4E2DA] bg-white text-zinc-700 hover:border-[#167c70] text-xs font-bold transition-colors cursor-pointer";
              }
            });
            updateGrnAudit();
          },
          { signal: ac.signal }
        );
      });

      rows.forEach((row) => {
        row.querySelectorAll<HTMLInputElement>("input").forEach((inp) => {
          inp.addEventListener("input", updateGrnAudit, { signal: ac.signal });
        });
      });

      stepCheckboxes.forEach((cb) => {
        cb.addEventListener("change", updateChecklistScore, { signal: ac.signal });
      });

      copyBtn?.addEventListener(
        "click",
        async () => {
          try {
            if (navigator.clipboard && latestClaimText) {
              await navigator.clipboard.writeText(latestClaimText);
              if (copyFeedback) {
                copyFeedback.classList.remove("hidden");
                setTimeout(() => copyFeedback.classList.add("hidden"), 3000);
              }
            }
          } catch {
            // Clipboard may be unavailable in restricted contexts
          }
        },
        { signal: ac.signal }
      );

      updateChecklistScore();
      updateGrnAudit();

      cleanups.push(() => {
        ac.abort();
        delete grnWidget.dataset.grnEnhanced;
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}

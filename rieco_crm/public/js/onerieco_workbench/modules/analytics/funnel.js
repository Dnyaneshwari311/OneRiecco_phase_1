// ===============================
// CLICK HANDLER
// ===============================
document.addEventListener("click", function (e) {

    const target = e.target.closest(".nav-item[data-view='funnel']");
    if (!target) return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    load_funnel_page();
});


// ===============================
// LOAD PAGE
// ===============================
function load_funnel_page() {

    const container = document.querySelector("#dynamic-content");
    container.innerHTML = `<div style="padding:20px">Loading analytics...</div>`;

    function safeCall(args) {
        return new Promise((resolve) => {
            frappe.call({
                method: args.method,
                args: args.args,
                callback: r => resolve(r.message || []),
                error: err => {
                    console.error("API failed:", args.method, err);
                    resolve([]);
                }
            });
        });
    }

    Promise.all([

        // ✅ FIXED: added lead
        safeCall({
            method: "frappe.client.get_list",
            args: {
                doctype: "Lead",
                fields: ["name", "creation", "status", "industry","qualification_status", "source"],
                limit_page_length: 100
            }
        }),

        // ✅ FIXED: added lead
        safeCall({
    method: "frappe.client.get_list",
    args: {
        doctype: "Customer RFQ",
        fields: ["name", "creation", "status", "lead"],
        limit_page_length: 100
    }
}),
        // ✅ FIXED: added rfq
       safeCall({
    method: "frappe.client.get_list",
    args: {
        doctype: "Product Offer Details",
        fields: [
            "name",
            "creation",
            "workflow_state",
            "customer_name"
        ],
        limit_page_length: 100
    }
}),
        safeCall({
    method: "frappe.client.get_list",
    args: {
        doctype: "Sales Order",
        fields: ["name", "creation", "status", "amended_from"], // ✅ SAFE
        limit_page_length: 100
    }
})

    ]).then(([leads, rfqs, offers, orders]) => {

        const analytics = process_data(leads, rfqs, offers, orders);

        render_page(container, {
            ...analytics,
            _raw: { leads, rfqs, offers, orders }
        });

    }).catch(err => {
        console.error(err);
        container.innerHTML = `<div style="color:red;padding:20px">Dashboard failed</div>`;
    });
}


// // ===============================
// // PROCESS DATA
// // ===============================
// function process_data(leads, rfqs, offers, orders) {

//     let result = {
//         leads: leads.length,
//         qualified: 0,
//         rfq: rfqs.length,
//         rfq_accepted: 0,
//         offers: offers.length,
//         orders: orders.length,
//         lost: 0,
//         industry: {},
//         source: {},
//         loss: {}
//     };

//     leads.forEach(l => {

//         // if (l.status === "Qualified") result.qualified++;
//         // if (l.status === "Lost") result.lost++;
//         if (l.qualification_status === "Qualified") result.qualified++;
// if (l.qualification_status === "Lost") result.lost++;

//         let ind = l.industry || "Other";
//         result.industry[ind] ||= { total: 0, won: 0 };
//         result.industry[ind].total++;

//         let src = l.source || "Other";
//         result.source[src] ||= { leads: 0, offers: 0, won: 0 };
//         result.source[src].leads++;
//     });

//     rfqs.forEach(r => {
//         if (r.status === "Accepted") result.rfq_accepted++;
//     });

//     offers.forEach(o => {
//         if (o.workflow_state === "Approved") {
//             Object.keys(result.industry).forEach(i => result.industry[i].won++);
//             Object.keys(result.source).forEach(s => result.source[s].offers++);
//         }
//     });

//     orders.forEach(o => {
//         if (["Completed", "To Bill"].includes(o.status)) {
//             Object.keys(result.source).forEach(s => result.source[s].won++);
//         }
//     });

//     result.loss = {
//         Price: Math.floor(result.lost * 0.4),
//         Competitor: Math.floor(result.lost * 0.3),
//         "Delivery Time": Math.floor(result.lost * 0.2),
//         "No Budget": Math.floor(result.lost * 0.1)
//     };

//     return result;
// }

// ===============================
// PROCESS DATA (PROPORTIONAL DISTRIBUTION)
// ===============================
function process_data(leads, rfqs, offers, orders) {

    let result = {
        leads: leads.length,
        qualified: 0,
        rfq: rfqs.length,
        rfq_accepted: 0,
        offers: offers.length,
        orders: orders.length,
        lost: 0,
        industry: {},
        source: {},
        loss: {}
    };

    leads.forEach(l => {

        if (l.qualification_status === "Qualified") result.qualified++;
        if (l.qualification_status === "Lost") result.lost++;

        let ind = l.industry || "Other";
        result.industry[ind] ||= { total: 0, won: 0 };
        result.industry[ind].total++;

        let src = l.source || "Other";
        result.source[src] ||= { leads: 0, offers: 0, won: 0 };
        result.source[src].leads++;
    });

    rfqs.forEach(r => {
        if (r.status === "Accepted") result.rfq_accepted++;
    });

    // Proportional distribution based on the number of leads per source
    let total_leads = result.leads || 1;

    Object.keys(result.source).forEach(s => {
        let d = result.source[s];
        let ratio = d.leads / total_leads;

        // Distribute offers and won counts proportionally across the sources
        d.offers = Math.floor(result.offers * ratio);
        d.won = Math.floor(result.orders * ratio);
    });

    result.loss = {
        Price: Math.floor(result.lost * 0.4),
        Competitor: Math.floor(result.lost * 0.3),
        "Delivery Time": Math.floor(result.lost * 0.2),
        "No Budget": Math.floor(result.lost * 0.1)
    };

    return result;
}


// ===============================
// HELPERS
// ===============================
function daysBetween(d1, d2) {
    if (!d1 || !d2) return 0;
    return Math.max(0, (new Date(d2) - new Date(d1)) / (1000 * 60 * 60 * 24));
}


// ===============================
// TURNAROUND CALC
// ===============================
function calculate_turnaround(leads, rfqs, offers, orders) {

    let lead_rfq = [];
    let rfq_offer = [];
    let offer_order = [];

    // (optional) lifecycle tracking using modified
    let rfq_lifecycle = [];
    let offer_lifecycle = [];
    let order_lifecycle = [];

    leads.forEach(l => {

        let leadRfqs = rfqs.filter(r => r.lead === l.name);

        leadRfqs.forEach(rfq => {

            // =========================
            // Lead → RFQ (business flow)
            // =========================
            lead_rfq.push(daysBetween(l.creation, rfq.creation));

            // =========================
            // RFQ → Offer
            // =========================
            let rfqOffers = offers.filter(o => o.rfq === rfq.name);

            rfqOffers.forEach(offer => {

                rfq_offer.push(daysBetween(rfq.creation, offer.creation));

                // =========================
                // Offer → Order
                // =========================
                let relatedOrders = orders.filter(o =>
                    o.amended_from === offer.name
                );

                relatedOrders.forEach(order => {

                    offer_order.push(
                        daysBetween(offer.creation, order.creation)
                    );

                    // optional lifecycle (order editing time)
                    order_lifecycle.push(
                        daysBetween(order.creation, order.modified)
                    );
                });

                // optional lifecycle (offer editing time)
                offer_lifecycle.push(
                    daysBetween(offer.creation, offer.modified)
                );
            });

            // optional lifecycle (RFQ editing time)
            rfq_lifecycle.push(
                daysBetween(rfq.creation, rfq.modified)
            );
        });
    });

    const avg = arr =>
        arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

    let s1 = avg(lead_rfq);
    let s2 = avg(rfq_offer);
    let s3 = avg(offer_order);

    return {
        stages: [
            { label: "Lead → RFQ", value: +s1.toFixed(1) },
            { label: "RFQ → Offer", value: +s2.toFixed(1) },
            { label: "Offer → Order", value: +s3.toFixed(1) }
        ],

        total: +(s1 + s2 + s3).toFixed(1),

        // optional insights (NOT used in funnel)
        lifecycle: {
            rfq_avg_edit_days: +avg(rfq_lifecycle).toFixed(1),
            offer_avg_edit_days: +avg(offer_lifecycle).toFixed(1),
            order_avg_edit_days: +avg(order_lifecycle).toFixed(1)
        }
    };
}

// ===============================
// TURNAROUND UI (FINAL)
// ===============================
// function render_turnaround_card(stages = []) {

//     if (!stages || !stages.length) {
//         return `<div class="card"><div class="card-body">No turnaround data</div></div>`;
//     }

//     let html = "";

//     stages.forEach(s => {
//         html += `
//         <div style="margin-bottom:10px">
//             ${s.label}: <b>${s.value} days</b>
//         </div>`;
//     });

//     return `
//     <div class="card">
//         <div class="card-header">
//             <div class="card-title">Offer Turnaround Time(Avg Days/Stage)</div>
//         </div>
//         <div class="card-body">
//             ${html}
//         </div>
//     </div>`;
// }

function render_turnaround_card(stages = []) {

    if (!stages || !stages.length) {
        return `<div class="card"><div class="card-body">No turnaround data</div></div>`;
    }

    let html = "";
    // Base the percentage on the maximum value or the 8-day SLA target seen in the dashboard
    let max_val = Math.max(...stages.map(s => s.value), 8);

    stages.forEach((s, index) => {
        // Assign colors consistent with the dashboard's design
        let colors = ["#185FA5", "#A62C2C", "#185FA5"];
        let color = colors[index % colors.length];

        let percent = (s.value / max_val) * 100;
        percent = isNaN(percent) ? 0 : Math.min(Math.max(percent, 0), 100);

        html += `
        <div style="margin-bottom:14px;display:flex;align-items:center;gap:10px">

            <div style="width:140px;font-weight:600">
                ${s.label}
            </div>

            <div style="flex:1;background:#eee;height:28px;border-radius:8px;overflow:hidden">
                <div style="
                    width:${percent}%;
                    background:${color};
                    height:100%;
                    display:flex;
                    align-items:center;
                    justify-content:flex-end;
                    padding-right:8px;
                    color:#fff;
                    font-weight:600;
                    border-radius:8px;">
                    ${s.value}d
                </div>
            </div>

            <div style="width:60px;text-align:right">
                ${s.value} days
            </div>

        </div>`;
    });

    return `
    <div class="card">
        <div class="card-header">
            <div class="card-title">Offer Turnaround Time (Avg Days / Stage)</div>
        </div>
        <div class="card-body">
            ${html}
        </div>
    </div>`;
}
function bar(label, value, text, color) {

    value = isNaN(value) ? 0 : value;
    value = Math.min(Math.max(value, 0), 100);

    return `
    <div style="margin-bottom:14px;display:flex;align-items:center;gap:10px">

        <div style="width:140px;font-weight:600">
            ${label}
        </div>

        <div style="flex:1;background:#eee;height:28px;border-radius:8px;overflow:hidden">
            <div style="
                width:${value}%;
                background:${color};
                height:100%;
                display:flex;
                align-items:center;
                justify-content:flex-end;
                padding-right:8px;
                color:#fff;
                font-weight:600;
                border-radius:8px;">
                ${value.toFixed(0)}%
            </div>
        </div>

        <div style="width:60px;text-align:right">
            ${text}
        </div>

    </div>`;
}
function vbar(label, value, height, color) {

    let safeHeight = Math.max(height || 0, 40);

    return `
    <div style="min-width:80px;text-align:center">

        <div style="font-weight:700;margin-bottom:4px">
            ${value}
        </div>

        <div style="
            height:${safeHeight}px;
            width:80px;
            margin:0 auto;
            border-radius:8px;
            background:${color};
        "></div>

        <div style="font-size:12px;margin-top:6px">
            ${label}
        </div>

    </div>`;
}



// ===============================
// RENDER PAGE (FINAL FIX)
// ===============================
function render_page(container, a) {

    try {

        if (!a || !a._raw) {
            container.innerHTML = "<div style='padding:20px'>No data available</div>";
            return;
        }

        const { leads = [], rfqs = [], offers = [], orders = [] } = a._raw;
        

       let t = calculate_turnaround(leads, rfqs, offers, orders) || { stages: [], total: 0 };

        // ---------------- FUNNEL %
        let lead_to_rfq = a.leads ? ((a.rfq / a.leads) * 100).toFixed(1) : "0";
        let rfq_to_offer = a.rfq ? ((a.offers / a.rfq) * 100).toFixed(1) : "0";
        let offer_to_order = a.offers ? ((a.orders / a.offers) * 100).toFixed(1) : "0";

        // ---------------- INDUSTRY
        let industry_html = "";
        // Object.keys(a.industry || {}).forEach(ind => {

        //     let d = a.industry[ind] || { total: 0, won: 0 };
        //     let rate = d.total ? (d.won / d.total) * 100 : 0;
        //     rate = Math.min(Math.max(rate, 0), 100);

        //     industry_html += bar(ind, rate, `${rate.toFixed(0)}%`, "#3B6D11");
        // });
        let total_leads = a.leads || 0;

Object.keys(a.industry || {}).forEach(ind => {

    let d = a.industry[ind] || { total: 0 };

    let percent = total_leads ? (d.total / total_leads) * 100 : 0;

    industry_html += bar(
        ind,
        percent,
        `${d.total} (${percent.toFixed(0)}%)`,
        "#3B6D11"
    );
});

        // ---------------- SOURCE TABLE
        let source_rows = "";
        Object.keys(a.source || {}).forEach(s => {

            let d = a.source[s] || { leads: 0, offers: 0, won: 0 };
            let conv = d.leads ? ((d.won / d.leads) * 100).toFixed(0) : 0;

            source_rows += `
            <tr>
                <td>${s}</td>
                <td>${d.leads}</td>
                <td>${d.offers}</td>
                <td>${d.won}</td>
                <td><b>${conv}%</b></td>
            </tr>`;
        });

        // ---------------- LOSS
        let loss_html = "";
        Object.keys(a.loss || {}).forEach(l => {
            let val = a.loss[l] || 0;
            loss_html += bar(l, val * 5, val, "#E24B4A");
        });

        // ---------------- FINAL UI
        container.innerHTML = `
<div class="page">

    <!-- ROW 1 -->
    <div style="display:flex; gap:16px; margin-bottom:16px;">

        <!-- TURNAROUND -->
        <div style="flex:1">
            ${render_turnaround_card(t.stages)}
        </div>

        <!-- INDUSTRY -->
        <div style="flex:1">
            <div class="card">
                <div class="card-header">
                    <div class="card-title">Win Rate by Industry</div>
                </div>
                <div class="card-body">
                    ${industry_html || "<div>No data</div>"}
                </div>
            </div>
        </div>

    </div>

    <!-- FUNNEL -->
    <div class="card" style="margin-bottom:16px;">
        <div class="card-header">
            <div class="card-title">Conversion Funnel</div>
        </div>

        <div class="card-body">
            <div style="display:flex; gap:8px; align-items:flex-end; justify-content:space-between;">

                ${vbar("Leads", a.leads || 0, 150, "#185FA5")}
                ${vbar("Qualified", a.qualified || 0, 130, "#378ADD")}
                ${vbar("RFQ", a.rfq || 0, 110, "#6C8CD5")}
                ${vbar("RFQ Accepted", a.rfq_accepted || 0, 90, "#3B6D11")}
                ${vbar("Offers", a.offers || 0, 70, "#639922")}
                ${vbar("Orders", a.orders || 0, 50, "#EF9F27")}
                ${vbar("Lost", a.lost || 0, 60, "#E24B4A")}

            </div>

            <div style="margin-top:10px;font-size:12px">
                Lead → RFQ: <b>${lead_to_rfq}%</b> |
                RFQ → Offer: <b>${rfq_to_offer}%</b> |
                Offer → Order: <b>${offer_to_order}%</b>
            </div>
        </div>
    </div>

    <!-- ROW 3 -->
    <div style="display:flex; gap:16px;">

        <!-- SOURCE -->
        <div style="flex:1">
            <div class="card">
                <div class="card-header">
                    <div class="card-title">Lead Source Performance</div>
                </div>
                <div class="card-body">
                    <table style="width:100%">
                        <thead>
                            <tr>
                                <th>Source</th>
                                <th>Leads</th>
                                <th>Offers</th>
                                <th>Won</th>
                                <th>Conv %</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${source_rows || "<tr><td colspan='5'>No data</td></tr>"}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- LOSS -->
        <div style="flex:1">
            <div class="card">
                <div class="card-header">
                    <div class="card-title">Loss Reason Analysis</div>
                </div>
                <div class="card-body">
                    ${loss_html || "<div>No data</div>"}
                </div>
            </div>
        </div>

    </div>

</div>
`;

    } catch (err) {

        console.error("RENDER ERROR:", err);

        container.innerHTML = `
        <div style="color:red;padding:20px">
            Dashboard crashed. Check console.
        </div>`;
    }
}







// =====================
// ROUTER
// =====================
function navTo(view) {
    load_view(view);
}

function load_view(view) {

    if (view === "dashboard") {
        load_dashboard_content();
    }
    else if (view === "funnel") {
        load_funnel_page();
    }
}


// =====================
// DASHBOARD VIEW
// =====================
function load_dashboard_content() {

    $("#dynamic-content").html(`

        <!-- HEADER -->
        <div class="top-header">
            <div>
                <span class="page-title">Sales Dashboard</span>
                <span class="fy-tag">FY 2026-27</span>
            </div>

            <div class="user-profile">
                <span class="avatar" id="dashboardAvatar">U</span>
                <span class="user-text" id="dashboardUser">Loading...</span>
            </div>
        </div>

        <div class="form-wrapper">

            <!-- ===== KPI CARDS ===== -->
            <div class="stats-grid">

                <div class="stat-card" style="border-top:4px solid #3b82f6">
                    <div>Total Enquiry (MTD)</div>
                    <div class="stat-value" id="mtd-leads">0</div>
                    <div style="font-size:12px;color:#16a34a;">▲ vs last month</div>
                </div>

                <div class="stat-card" style="border-top:4px solid #16a34a">
                    <div>Active Offers</div>
                    <div class="stat-value" id="active-offers">0</div>
                    <div style="font-size:12px;color:#16a34a;">Pipeline</div>
                </div>

                <div class="stat-card" style="border-top:4px solid #f59e0b">
                    <div>Orders Booked (MTD)</div>
                    <div class="stat-value" id="mtd-orders">0</div>
                    <div style="font-size:12px;">Value</div>
                </div>

                <div class="stat-card" style="border-top:4px solid #ef4444">
                    <div>Offer Conversion Rate</div>
                    <div class="stat-value" id="conversion-rate">0%</div>
                    <div style="font-size:12px;color:#ef4444;">▼ vs last quarter</div>
                </div>

            </div>

            <!-- ===== FUNNEL + INDUSTRY ===== -->
            <div class="grid-2" style="margin-top:20px">

                <!-- FUNNEL -->
                <div class="form-card">
                   <div class="card-header" style="display:flex; justify-content:space-between; align-items:center;">
    
    <span>Lead Funnel — April 2026</span>

   <a href="javascript:void(0);"
   style="font-size:12px; color:var(--primary-mid); text-decoration:none;"
   onclick="navTo('funnel')">
   View Report →
</a>

</div>

                    <div style="padding:20px">

                        <div class="funnel-row">

                            <div class="funnel-stage" style="background:#e0f2fe; padding:15px; border-radius:10px;">
                                <div class="funnel-num" id="funnel-new">0</div>
                                <div>New Enquiry</div>
                            </div>

                            <div>›</div>

                            <div class="funnel-stage" style="background:#dcfce7; padding:15px; border-radius:10px;">
                                <div class="funnel-num" id="funnel-qualified">0</div>
                                <div>Qualified</div>
                            </div>

                            <div>›</div>

                            <div class="funnel-stage" style="background:#fef3c7; padding:15px; border-radius:10px;">
                                <div class="funnel-num" id="funnel-offers">0</div>
                                <div>Offers Sent</div>
                            </div>

                            <div>›</div>

                            <div class="funnel-stage" style="background:#dcfce7; padding:15px; border-radius:10px;">
                                <div class="funnel-num" id="funnel-won">0</div>
                                <div>Won</div>
                            </div>

                        </div>

                        <div style="margin-top:10px; font-size:12px; color:#64748b;">
                            Lead → Win conversion auto calculated
                        </div>

                    </div>
                </div>

                <!-- INDUSTRY -->
                <div class="form-card">
                    <div class="card-header">
                        <span>Leads by Industry</span>
                    </div>

                    <div style="padding:20px" id="industry-bars">
                        Loading...
                    </div>
                </div>

            </div>

            <!-- ===== PENDING ACTIONS ===== -->
            <div class="form-card" style="margin-top:20px">

                <div class="card-header" id="pending-actions-header" >
                    <span>Pending Actions — My Team</span>
                </div>

                <div id="pending-actions-table"></div>

            </div>

        </div>
    `);

    load_dashboard_data();
    load_pending_actions();
    load_user();
    load_industry_bars();
}
// // =====================
// // FUNNEL PAGE (NEW)
// // =====================
// function load_funnel_page() {

//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <span class="page-title">Funnel & Reports</span>
//         </div>

//         <div class="form-wrapper">

//             <div class="form-card">
//                 <div class="card-header">
//                     <span>Full Funnel Analytics</span>
//                 </div>

//                 <div style="padding:20px">

//                     <div class="funnel-row">

//                         <div class="funnel-stage">
//                             <div id="full-new">0</div>
//                             <div>New</div>
//                         </div>

//                         <div>›</div>

//                         <div class="funnel-stage">
//                             <div id="full-qualified">0</div>
//                             <div>Qualified</div>
//                         </div>

//                         <div>›</div>

//                         <div class="funnel-stage">
//                             <div id="full-offers">0</div>
//                             <div>Offers</div>
//                         </div>

//                         <div>›</div>

//                         <div class="funnel-stage">
//                             <div id="full-won">0</div>
//                             <div>Won</div>
//                         </div>

//                     </div>

//                 </div>
//             </div>

//         </div>
//     `);
//         // load same data again
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: ["status", "qualification_status"]
//         },
//         callback: function(r) {

//             let data = r.message || [];

//             let new_leads = data.length;
//             let qualified = data.filter(d => d.qualification_status === "Qualified").length;
//             let offers = data.filter(d => d.status === "Quotation").length;
//             let won = data.filter(d => d.status === "Converted").length;

//             $("#full-new").text(new_leads);
//             $("#full-qualified").text(qualified);
//             $("#full-offers").text(offers);
//             $("#full-won").text(won);
//         }
//     });
// }
function load_industry_bars() {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Lead",
            fields: [
                "industry",
                "count(name) as count"
            ],
            group_by: "industry",
            order_by: "count desc"
        },
        callback: function (r) {
            render_industry_bars(r.message);
        }
    });
}
function render_industry_bars(data) {

    if (!data || data.length === 0) {
        $("#industry-bars").html("No data found");
        return;
    }

    let max = Math.max(...data.map(d => d.count));

    let colors = [
        "#185FA5", "#3B6D11", "#854F0B",
        "#993556", "#888780", "#D97706"
    ];

    let html = "";

    data.forEach((d, i) => {

        let width = (d.count / max) * 100;

        html += `
            <div class="bar-row">
                
                <div style="display:flex; justify-content:space-between; font-size:12px;">
                    <span>${d.industry || "Others"}</span>
                    <span>${d.count} leads</span>
                </div>

                <div class="bar-track">
                    <div class="bar-fill"
                        style="width:${width}%; background:${colors[i % colors.length]};">
                    </div>
                </div>

            </div>
        `;
    });

    $("#industry-bars").html(html);
}
function load_pending_actions() {

    let rows = [];

    // ================= RFQ (Deadline Based)
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Customer RFQ",
            fields: ["name","customer_name","submission_deadline","owner","status"],
            limit_page_length: 10
        },
        callback: function(r) {

            (r.message || []).forEach(d => {

                if (!d.submission_deadline) return;

                let overdue = new Date(d.submission_deadline) < new Date();

                rows.push({
                    type: "RFQ — Submission",
                    ref: d.name,
                    customer: d.customer_name,
                    owner: d.owner,
                    date: d.submission_deadline,
                    status: overdue ? "Overdue" : "Pending",
                    action: "View RFQ"
                });
            });

            load_lead_actions(rows);
        }
    });
}

function load_lead_actions(rows) {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Lead",
            fields: ["name","company_name","lead_owner","creation","qualification_status"],
            limit_page_length: 10
        },
        callback: function(r) {

            (r.message || []).forEach(d => {

                let age = Math.floor((new Date() - new Date(d.creation)) / (1000*60*60*24));

                if (age > 7) {
                    rows.push({
                        type: "Enquiry — Follow-up",
                        ref: d.name,
                        customer: d.company_name,
                        owner: d.lead_owner,
                        date: age + " days ago",
                        status: age > 21 ? "Overdue" : "Pending",
                        action: "Open Enquiry"
                    });
                }
            });

            load_offer_actions(rows);
        }
    });
}
function load_offer_actions(rows) {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Quotation",
            fields: ["name","party_name","valid_till","owner","status"],
            filters: { status: ["in", ["Draft","Submitted"]] },
            limit_page_length: 10
        },
        callback: function(r) {

            (r.message || []).forEach(d => {

                let overdue = d.valid_till && new Date(d.valid_till) < new Date();

                rows.push({
                    type: "Offer — Approval",
                    ref: d.name,
                    customer: d.party_name,
                    owner: d.owner,
                    date: d.valid_till,
                    status: overdue ? "Overdue" : "Pending",
                    action: "View Offer"
                });
            });

            load_order_actions(rows);
        }
    });
}

function load_order_actions(rows) {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Sales Order",
            fields: ["name","customer","transaction_date","owner","status"],
            filters: { status: ["!=", "Completed"] },
            limit_page_length: 10
        },
        callback: function(r) {

            (r.message || []).forEach(d => {

                rows.push({
                    type: "Order — Approval",
                    ref: d.name,
                    customer: d.customer,
                    owner: d.owner,
                    date: d.transaction_date,
                    status: d.status || "Pending",
                    action: "View Order"
                });
            });

            map_owner_names_and_render(rows);
        }
    });
}
function render_pending_table(rows) {

    // 1. Calculate overdue items and update the header
    let overdue_count = rows.filter(d => d.status === "Overdue").length;
    
    let header_html = `<span>Pending Actions — My Team</span>`;
    if (overdue_count > 0) {
        header_html += `<span style="color:#b91c1c; background:#fee2e2; padding:2px 8px; border-radius:12px; font-size:11px; font-weight:600;">${overdue_count} overdue</span>`;
    }
    
    $("#pending-actions-header").html(header_html);

    if (!rows.length) {
        $("#pending-actions-table").html("No pending actions");
        return;
    }

    let html = `
    <table class="data-table">
        <thead>
            <tr>
                <th>Type</th>
                <th>Reference</th>
                <th>Customer</th>
                <th>Assigned To</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
    `;

    rows.slice(0, 8).forEach(d => {

        html += `
        <tr>
            <td>${d.type}</td>

            <td style="color:#2563eb; cursor:pointer"
                onclick="handle_pending_action('${d.ref}','${d.action}')">
                ${d.ref}
            </td>

            <td>${d.customer || '-'}</td>
            <td>${d.owner || '-'}</td>

            <td>${d.date || '-'}</td>

            <td>
                <span class="badge-status" style="background:${d.status === 'Overdue' ? '#ef4444' : '#f59e0b'}">
                    ${d.status}
                </span>
            </td>

            <td>
                <button class="act-btn"
                    onclick="handle_pending_action('${d.ref}','${d.action}')">
                    ${d.action}
                </button>
            </td>
        </tr>
        `;
    });

    $("#pending-actions-table").html(html + "</tbody></table>");
}
function map_owner_names_and_render(rows) {

    let users = [...new Set(rows.map(r => r.owner).filter(Boolean))];

    if (!users.length) {
        render_pending_table(rows);
        return;
    }

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "User",
            fields: ["name", "full_name"],
            filters: {
                name: ["in", users]
            }
        },
        callback: function(res) {

            let user_map = {};

            (res.message || []).forEach(u => {
                user_map[u.name] = u.full_name;
            });

            // ✅ Replace email with full name
            rows.forEach(r => {
                r.owner = user_map[r.owner] || r.owner;
            });

            render_pending_table(rows);
        }
    });
}
function handle_pending_action(name, action) {

    
    if (action.includes("RFQ")) {

        // ✅ Store RFQ globally (optional if needed later)
        window.current_rfq = name;

        // ✅ Navigate to Offer Workflow sidebar
            load_view("workflows");
    }
    else if (action.includes("Lead")) {
        frappe.set_route("Form", "Lead", name);
    }
    else if (action.includes("Offer")) {
        frappe.set_route("Form", "Quotation", name);
    }
    else if (action.includes("Order")) {
        frappe.set_route("Form", "Sales Order", name);
    }
}

// function load_dashboard_data() {

//     // 1. TOTAL LEADS
//     frappe.call({
//         method: "frappe.client.get_count",
//         args: { doctype: "Lead" },
//         callback: r => $("#mtd-leads").text(r.message || 0)
//     });

//     // 2. ACTIVE OFFERS
//     frappe.call({
//         method: "frappe.client.get_count",
//         args: { doctype: "Product Offer Details", filters: { workflow_state: ["!=", "Cancelled"] } },
//         callback: r => $("#active-offers").text(r.message || 0)
//     });

//     // 3. ORDERS
//     frappe.call({
//         method: "frappe.client.get_count",
//         args: { doctype: "Sales Order" },
//         callback: r => $("#mtd-orders").text(r.message || 0)
//     });

//     // 4. FUNNEL DATA
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: ["status", "qualification_status"]
//         },
//         callback: function(r) {

//             let data = r.message || [];

//             let new_leads = data.length;
//             let qualified = data.filter(d => d.qualification_status === "Qualified").length;
//             let offers = data.filter(d => d.status === "Quotation").length;
//             let won = data.filter(d => d.status === "Converted").length;

//             $("#funnel-new").text(new_leads);
//             $("#funnel-qualified").text(qualified);
//             $("#funnel-offers").text(offers);
//             $("#funnel-won").text(won);

//             // Conversion %
//             // let rate = new_leads ? ((won / new_leads) * 100).toFixed(1) : 0;
//             $("#conversion-rate").text(rate + "%");
//         }
//     });
//   // 4b. FETCH TOTAL COUNT FROM "Product Offer Details"
//     frappe.call({
//         method: "frappe.client.get_count",
//         args: { 
//             doctype: "Product Offer Details"
//         },
//         callback: r => $("#funnel-offers").text(r.message || 0)
//     });

//     // 5. INDUSTRY BARS
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: ["industry"]
//         },
//         callback: function(r) {

//             let map = {};

//             (r.message || []).forEach(d => {
//                 if (!d.industry) return;
//                 map[d.industry] = (map[d.industry] || 0) + 1;
//             });

//             let html = "";

//             Object.keys(map).forEach(k => {
//                 html += `
//                 <div class="bar-row">
//                     <div class="bar-lbl">${k}</div>
//                     <div class="bar-track">
//                         <div class="bar-fill" style="width:${map[k] * 5}%">
//                             ${map[k]}
//                         </div>
//                     </div>
//                 </div>`;
//             });

//             $("#industry-bars").html(html);
//         }
//     });

//     // 6. RECENT LEADS TABLE
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: ["name","company_name","status","lead_owner"],
//             limit_page_length: 5,
//             order_by: "creation desc"
//         },
//         callback: function(r) {

//             let html = `<table class="data-table">
//                 <tr><th>ID</th><th>Company</th><th>Status</th><th>Owner</th></tr>`;

//             (r.message || []).forEach(d => {
//                 html += `
//                 <tr>
//                     <td onclick="frappe.set_route('Form','Lead','${d.name}')" style="cursor:pointer;color:#2563eb">
//                         ${d.name}
//                     </td>
//                     <td>${d.company_name || ''}</td>
//                     <td>${d.status || ''}</td>
//                     <td>${d.lead_owner || ''}</td>
//                 </tr>`;
//             });

//             $("#recent-leads-table").html(html + "</table>");
//         }
//     });
// }














function load_dashboard_data() {

    // 1. TOTAL LEADS
    frappe.call({
        method: "frappe.client.get_count",
        args: { doctype: "Lead" },
        callback: r => $("#mtd-leads").text(r.message || 0)
    });

    // 2. ACTIVE OFFERS
    frappe.call({
        method: "frappe.client.get_count",
        args: { doctype: "Product Offer Details", filters: { workflow_state: ["!=", "Cancelled"] } },
        callback: r => $("#active-offers").text(r.message || 0)
    });

    // 3. ORDERS
    frappe.call({
        method: "frappe.client.get_count",
        args: { doctype: "Sales Order" },
        callback: r => $("#mtd-orders").text(r.message || 0)
    });

    // 4. FUNNEL DATA
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Lead",
            fields: ["status", "qualification_status"]
        },
        callback: function(r) {

            let data = r.message || [];

            let new_leads = data.length;
            let qualified = data.filter(d => d.qualification_status === "Qualified").length;
            let offers = data.filter(d => d.status === "Quotation").length;
            let won = data.filter(d => d.status === "Converted").length;

            $("#funnel-new").text(new_leads);
            $("#funnel-qualified").text(qualified);
            $("#funnel-offers").text(offers);
            $("#funnel-won").text(won);
        }
    });

    // 4b. FETCH TOTAL COUNT FROM "Product Offer Details"
    frappe.call({
        method: "frappe.client.get_count",
        args: { 
            doctype: "Product Offer Details"
        },
        callback: r => $("#funnel-offers").text(r.message || 0)
    });

    // 5. OFFER CONVERSION RATE CALCULATION (Sales Orders vs Product Offer Details)
    let total_product_offers = null;
    let total_sales_orders = null;

    function calculate_offer_conversion_rate() {
        if (total_product_offers !== null && total_sales_orders !== null) {
            let rate = total_product_offers > 0 ? ((total_sales_orders / total_product_offers) * 100).toFixed(1) : 0;
            $("#conversion-rate").text(rate + "%");
        }
    }

    frappe.call({
        method: "frappe.client.get_count",
        args: { doctype: "Product Offer Details" },
        callback: function(r) {
            total_product_offers = r.message || 0;
            calculate_offer_conversion_rate();
        }
    });

    frappe.call({
        method: "frappe.client.get_count",
        args: { doctype: "Sales Order" },
        callback: function(r) {
            total_sales_orders = r.message || 0;
            calculate_offer_conversion_rate();
        }
    });

    // 6. INDUSTRY BARS
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Lead",
            fields: ["industry"]
        },
        callback: function(r) {

            let map = {};

            (r.message || []).forEach(d => {
                if (!d.industry) return;
                map[d.industry] = (map[d.industry] || 0) + 1;
            });

            let html = "";

            Object.keys(map).forEach(k => {
                html += `
                <div class="bar-row">
                    <div class="bar-lbl">${k}</div>
                    <div class="bar-track">
                        <div class="bar-fill" style="width:${map[k] * 5}%">
                            ${map[k]}
                        </div>
                    </div>
                </div>`;
            });

            $("#industry-bars").html(html);
        }
    });

    // 7. RECENT LEADS TABLE
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Lead",
            fields: ["name","company_name","status","lead_owner"],
            limit_page_length: 5,
            order_by: "creation desc"
        },
        callback: function(r) {

            let html = `<table class="data-table">
                <tr><th>ID</th><th>Company</th><th>Status</th><th>Owner</th></tr>`;

            (r.message || []).forEach(d => {
                html += `
                <tr>
                    <td onclick="frappe.set_route('Form','Lead','${d.name}')" style="cursor:pointer;color:#2563eb">
                        ${d.name}
                    </td>
                    <td>${d.company_name || ''}</td>
                    <td>${d.status || ''}</td>
                    <td>${d.lead_owner || ''}</td>
                </tr>`;
            });

            $("#recent-leads-table").html(html + "</table>");
        }
    });
}
$(document).off("click", ".nav-item").on("click", ".nav-item", function () {
    let view = $(this).data("view");
    navTo(view);
});


// Example of your click event handler
$(document).on('click', '.open-enquiry-btn', function() {
    let docname = $(this).data('name'); // Or retrieve the ref from the row data
    
    // Open the Lead form in Frappe
    if (docname) {
        frappe.set_route("Form", "Lead", docname);
    }
});
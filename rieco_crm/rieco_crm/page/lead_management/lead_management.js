
// frappe.pages['lead-management'].on_page_load = function (wrapper) {

//     let page = frappe.ui.make_app_page({
//         parent: wrapper,
//         title: '',
//         single_column: true
//     });

//     $("body").addClass("no-navbar");
//     $(".navbar, .page-head").hide();

//     $(wrapper).find(".layout-main-section").html(`

//         <div class="onerieco-container">

//             <!-- SIDEBAR -->
//             <div class="onerieco-sidebar">
//                 <div class="brand-area">
//                     <div class="brand-name">OneRIECO</div>
//                     <div class="brand-sub">Business Workbench</div>
//                     <div class="brand-phase">PHASE 1 DEMO</div>
//                 </div>

//                 <div class="sidebar-nav">
//                     <div class="nav-label">SALES CRM</div>

//                     <div class="nav-item" onclick="frappe.set_route('app/lead-dashboard')">
//                         Dashboard
//                     </div>

//                     <div class="nav-item active">
//                         Lead Management
//                     </div>

//                     <div class="nav-item" onclick="frappe.set_route('app/lead-dashboard')">
//                         New Lead
//                     </div>
//                 </div>
//             </div>

//             <!-- MAIN -->
//             <div class="onerieco-main">

//                 <div class="top-header">
//                     <span class="page-title">Lead Management</span>
//                 </div>

//                 <!-- FILTER BAR -->
//                 <div class="form-wrapper">
//                     <div class="form-card">

//                         <div style="display:flex; gap:12px; padding:15px; align-items:center; flex-wrap:wrap;">

//                             <input id="search-box"
//                                 placeholder="Search company, contact..."
//                                 class="custom-input"
//                                 style="width:220px">

//                             <select id="stage-filter" class="custom-input" style="width:160px">
//                                 <option value="">All Stages</option>
//                                 <option>Lead</option>
//                                 <option>Open</option>
//                                 <option>Replied</option>
//                                 <option>Opportunity</option>
//                                 <option>Quotation</option>
//                                 <option>Lost Quotation</option>
//                                 <option>Interested</option>
//                                 <option>Converted</option>
//                                 <option>Do Not Contact</option>
//                             </select>

//                             <select id="industry-filter" class="custom-input" style="width:160px">
//                                 <option value="">All Industries</option>
//                             </select>

//                             <select id="owner-filter" class="custom-input" style="width:200px">
//                                 <option value="">All Sales Engineers</option>
//                             </select>

//                             <!-- ✅ NEW QUALIFICATION FILTER -->
//                             <select id="qualification-filter" class="custom-input" style="width:180px">
//                                 <option value="">All Qualification</option>
//                                 <option>Unqualified</option>
//                                 <option>In Process</option>
//                                 <option>Qualified</option>
//                                 <option>Stale</option>
//                             </select>

//                             <button class="btn-onerieco-primary" id="new-lead-btn">
//                                 + New Lead
//                             </button>

//                         </div>

//                         <div id="stale-alert" style="display:none; margin:10px 15px; padding:10px; background:#fff7ed; border:1px solid #fed7aa; border-radius:6px;"></div>

//                         <div id="lead-table"></div>

//                     </div>
//                 </div>

//             </div>
//         </div>
//     `);

//     load_filters();
//     load_leads();
//     bind_events();
// };



// // =====================
// // FILTERS
// // =====================
// function load_filters() {

//     // Industry
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Industry Type",
//             fields: ["name"]
//         },
//         callback: r => {
//             let options = `<option value="">All Industries</option>`;
//             (r.message || []).forEach(d => {
//                 options += `<option value="${d.name}">${d.name}</option>`;
//             });
//             $("#industry-filter").html(options);
//         }
//     });

//     // Users
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "User",
//             fields: ["name", "full_name"],
//             filters: { enabled: 1 }
//         },
//         callback: r => {
//             let options = `<option value="">All Sales Engineers</option>`;
//             (r.message || []).forEach(u => {
//                 options += `<option value="${u.name}">
//                     ${u.full_name || u.name}
//                 </option>`;
//             });
//             $("#owner-filter").html(options);
//         }
//     });
// }



// // =====================
// // LOAD LEADS
// // =====================
// function load_leads() {

//     let search = $("#search-box").val();
//     let stage = $("#stage-filter").val();
//     let industry = $("#industry-filter").val();
//     let owner = $("#owner-filter").val();
//     let qualification = $("#qualification-filter").val();

//     let filters = [];

//     if (stage) filters.push(["status", "=", stage]);
//     if (industry) filters.push(["industry", "=", industry]);
//     if (owner) filters.push(["lead_owner", "=", owner]);
//     if (qualification) filters.push(["qualification_status", "=", qualification]);

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: [
//                 "name",
//                 "company_name",
//                 "lead_name",
//                 "status",
//                 "industry",
//                 "lead_owner",
//                 "qualification_status",
//                 "creation"
//             ],
//             filters: filters
//         },
//         callback: function (r) {

//             let leads = r.message || [];

//             let users = [...new Set(leads.map(l => l.lead_owner).filter(Boolean))];

//             frappe.call({
//                 method: "frappe.client.get_list",
//                 args: {
//                     doctype: "User",
//                     fields: ["name", "full_name"],
//                     filters: { name: ["in", users] }
//                 },
//                 callback: function (u) {

//                     let user_map = {};
//                     (u.message || []).forEach(x => {
//                         user_map[x.name] = x.full_name;
//                     });

//                     render_table(leads, user_map);
//                 }
//             });
//         }
//     });
// }



// // =====================
// // TABLE
// // =====================
// function render_table(leads, user_map) {

//     let stale_count = 0;

//     let html = `
//         <table class="table">
//             <thead>
//                 <tr>
//                     <th>Lead ID</th>
//                     <th>Company</th>
//                     <th>Contact</th>
//                     <th>Industry</th>
//                     <th>Assigned To</th>
//                     <th>Stage</th>
//                     <th>Qualification</th>
//                     <th>Age</th>
//                     <th>Action</th>
//                 </tr>
//             </thead>
//             <tbody>
//     `;

//     leads.forEach(d => {

//         let search = $("#search-box").val();

//         if (search &&
//             !(`${d.company_name} ${d.lead_name}`.toLowerCase().includes(search.toLowerCase()))
//         ) return;

//         let age = get_days(d.creation);
//         let is_stale = age > 21;

//         if (is_stale) stale_count++;

//         let user_name = user_map[d.lead_owner] || d.lead_owner || "Unassigned";

//         html += `
//             <tr>
//                 <td onclick="frappe.set_route('Form','Lead','${d.name}')" style="cursor:pointer;color:#2563eb">
//                     ${d.name}
//                 </td>

//                 <td><b>${d.company_name || ''}</b></td>
//                 <td>${d.lead_name || ''}</td>
//                 <td>${d.industry || ''}</td>

//                 <td><b>${user_name}</b></td>

//                 <td>${badge(d.status)}</td>

//                 <td>${qualification_badge(d.qualification_status)}</td>

//                 <td style="color:${is_stale ? 'red' : '#64748b'}">
//                     ${age} days
//                 </td>

//                 <td>${action_btn(d.status, is_stale)}</td>
//             </tr>
//         `;
//     });

//     html += `</tbody></table>`;
//     $("#lead-table").html(html);

//     if (stale_count > 0) {
//         $("#stale-alert")
//             .show()
//             .html(`⚠ ${stale_count} stale leads (>21 days) need follow-up`);
//     } else {
//         $("#stale-alert").hide();
//     }
// }



// // =====================
// // HELPERS
// // =====================
// function get_days(date) {
//     let d = new Date(date);
//     let now = new Date();
//     return Math.floor((now - d) / (1000 * 60 * 60 * 24));
// }

// function badge(status) {

//     let color = "#94a3b8";

//     if (status === "Lead") color = "#3b82f6";
//     if (status === "Opportunity") color = "#f59e0b";
//     if (status === "Converted") color = "#22c55e";

//     return `<span style="padding:4px 10px;border-radius:12px;color:#fff;background:${color};font-size:11px;">
//         ${status}
//     </span>`;
// }

// function qualification_badge(q) {

//     let color = "#94a3b8";

//     if (q === "Unqualified") color = "#ef4444";
//     if (q === "In Process") color = "#f59e0b";
//     if (q === "Qualified") color = "#22c55e";
//     if (q=== "Stale") color = "#dc2626";

//     return `<span style="padding:4px 10px;border-radius:12px;color:#fff;background:${color};font-size:11px;">
//         ${q || "N/A"}
//     </span>`;
// }

// function action_btn(status, stale) {

//     if (stale) return `<button style="color:red;">Escalate</button>`;
//     if (status === "Lead") return `<button>Assign</button>`;
//     if (status === "Opportunity") return `<button>Update</button>`;
//     if (status === "Converted") return `<button>View</button>`;

//     return `<button>Follow-up</button>`;
// }

// function action_btn(q, stale) {
    
//     if (stale) return `<button style="color:red;">Escalate</button>`;
//     if (q === "Unqualified") return `<button>Review</button>`;
//     if (q === "In Process") return `<button>Update</button>`;
//     if (q === "Qualified") return `<button>View</button>`;
//     if (q === "Stale") return `<button style="color:red;">Escalate</button>`;

//     // return `<button>Follow-up</button>`;
// }

 


// // =====================
// // EVENTS
// // =====================
// function bind_events() {

//     $(document).on("keyup change",
//         "#search-box, #stage-filter, #industry-filter, #owner-filter, #qualification-filter",
//         load_leads
//     );

//     $(document).on("click", "#new-lead-btn", function () {
//         frappe.set_route("app/lead-dashboard");
//     });
// }





// frappe.pages['lead-management'].on_page_load = function (wrapper) {

//     let page = frappe.ui.make_app_page({
//         parent: wrapper,
//         title: '',
//         single_column: true
//     });

//     $("body").addClass("no-navbar");
//     $(".navbar, .page-head").hide();

//     $(wrapper).find(".layout-main-section").html(`

//         <div class="onerieco-container">

//             <div class="onerieco-sidebar">
//                 <div class="brand-area">
//                     <div class="brand-name">OneRIECO</div>
//                     <div class="brand-sub">Business Workbench</div>
//                     <div class="brand-phase">PHASE 1 DEMO</div>
//                 </div>

//                 <div class="sidebar-nav">
//                     <div class="nav-label">SALES CRM</div>

//                     <div class="nav-item" onclick="frappe.set_route('app/lead-dashboard')">
//                         Dashboard
//                     </div>

//                     <div class="nav-item active">
//                         Lead Management
//                     </div>

//                     <div class="nav-item" onclick="frappe.set_route('app/lead-dashboard')">
//                         New Lead
//                     </div>
//                 </div>
//             </div>

//             <div class="onerieco-main">

//                 <div class="top-header">
//                     <span class="page-title">Lead Management</span>
//                 </div>

//                 <div class="form-wrapper">
//                     <div class="form-card">

//                         <div style="display:flex; gap:12px; padding:15px; align-items:center; flex-wrap:wrap;">

//                             <input id="search-box" placeholder="Search company, contact..." class="custom-input" style="width:220px">

//                             <select id="stage-filter" class="custom-input" style="width:160px">
//                                 <option value="">All Stages</option>
//                                 <option>Lead</option>
//                                 <option>Open</option>
//                                 <option>Replied</option>
//                                 <option>Opportunity</option>
//                                 <option>Quotation</option>
//                                 <option>Lost Quotation</option>
//                                 <option>Interested</option>
//                                 <option>Converted</option>
//                                 <option>Do Not Contact</option>
//                             </select>

//                             <select id="industry-filter" class="custom-input" style="width:160px">
//                                 <option value="">All Industries</option>
//                             </select>

//                             <select id="owner-filter" class="custom-input" style="width:200px">
//                                 <option value="">All Sales Engineers</option>
//                             </select>

//                             <select id="qualification-filter" class="custom-input" style="width:180px">
//                                 <option value="">All Qualification</option>
//                                 <option>Unqualified</option>
//                                 <option>In Process</option>
//                                 <option>Qualified</option>
//                                 <option>Stale</option>
//                             </select>

//                             <button class="btn-onerieco-primary" id="new-lead-btn">
//                                 + New Lead
//                             </button>

//                         </div>

//                         <div id="stale-alert" style="display:none; margin:10px 15px; padding:10px;"></div>

//                         <div id="lead-table"></div>

//                     </div>
//                 </div>

//             </div>
//         </div>
//     `);

//     load_filters();
//     load_leads();
//     bind_events();
// };



// // =====================
// // FILTERS
// // =====================
// function load_filters() {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: { doctype: "Industry Type", fields: ["name"] },
//         callback: r => {
//             let options = `<option value="">All Industries</option>`;
//             (r.message || []).forEach(d => {
//                 options += `<option value="${d.name}">${d.name}</option>`;
//             });
//             $("#industry-filter").html(options);
//         }
//     });

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "User",
//             fields: ["name", "full_name"],
//             filters: { enabled: 1 }
//         },
//         callback: r => {
//             let options = `<option value="">All Sales Engineers</option>`;
//             (r.message || []).forEach(u => {
//                 options += `<option value="${u.name}">${u.full_name || u.name}</option>`;
//             });
//             $("#owner-filter").html(options);
//         }
//     });
// }



// // =====================
// // LOAD LEADS
// // =====================
// function load_leads() {

//     let filters = [];

//     if ($("#stage-filter").val()) filters.push(["status", "=", $("#stage-filter").val()]);
//     if ($("#industry-filter").val()) filters.push(["industry", "=", $("#industry-filter").val()]);
//     if ($("#owner-filter").val()) filters.push(["lead_owner", "=", $("#owner-filter").val()]);
//     if ($("#qualification-filter").val()) filters.push(["qualification_status", "=", $("#qualification-filter").val()]);

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: ["name","company_name","lead_name","status","industry","lead_owner","qualification_status","creation"],
//             filters: filters
//         },
//         callback: function (r) {

//             let leads = r.message || [];

//             let users = [...new Set(leads.map(l => l.lead_owner).filter(Boolean))];

//             frappe.call({
//                 method: "frappe.client.get_list",
//                 args: {
//                     doctype: "User",
//                     fields: ["name","full_name"],
//                     filters: { name: ["in", users] }
//                 },
//                 callback: function (u) {

//                     let user_map = {};
//                     (u.message || []).forEach(x => {
//                         user_map[x.name] = x.full_name;
//                     });

//                     render_table(leads, user_map);
//                 }
//             });
//         }
//     });
// }



// // =====================
// // TABLE
// // =====================
// function render_table(leads, user_map) {

//     let html = `<table class="table"><thead>
//         <tr>
//             <th>Lead ID</th>
//             <th>Company</th>
//             <th>Contact</th>
//             <th>Industry</th>
//             <th>Assigned To</th>
//             <th>Stage</th>
//             <th>Qualification</th>
//             <th>Age</th>
//             <th>Action</th>
//         </tr></thead><tbody>`;

//     leads.forEach(d => {

//         let age = get_days(d.creation);
//         let stale = age > 21;

//         let user_name = user_map[d.lead_owner] || d.lead_owner || "Unassigned";

//         html += `
//         <tr>
//             <td onclick="frappe.set_route('Form','Lead','${d.name}')" style="cursor:pointer;color:#2563eb">${d.name}</td>
//             <td><b>${d.company_name || ''}</b></td>
//             <td>${d.lead_name || ''}</td>
//             <td>${d.industry || ''}</td>
//             <td><b>${user_name}</b></td>
//             <td>${badge(d.status)}</td>
//             <td>${qualification_badge(d.qualification_status)}</td>
//             <td style="color:${stale ? 'red' : '#64748b'}">${age} days</td>
//             <td>${action_btn(d, stale)}</td>
//         </tr>`;
//     });

//     html += `</tbody></table>`;
//     $("#lead-table").html(html);
// }



// // =====================
// // HELPERS
// // =====================
// function get_days(date) {
//     return Math.floor((new Date() - new Date(date)) / (1000*60*60*24));
// }

// function badge(status) {
//     let c = status === "Lead" ? "#3b82f6" :
//             status === "Opportunity" ? "#f59e0b" :
//             status === "Converted" ? "#22c55e" : "#94a3b8";

//     return `<span style="padding:4px 10px;border-radius:12px;color:#fff;background:${c};font-size:11px;">${status}</span>`;
// }

// function qualification_badge(q) {
//     let c = q === "Unqualified" ? "#ef4444" :
//             q === "In Process" ? "#f59e0b" :
//             q === "Qualified" ? "#22c55e" : "#94a3b8";

//     return `<span style="padding:4px 10px;border-radius:12px;color:#fff;background:${c};font-size:11px;">${q || "N/A"}</span>`;
// }



// // =====================
// // ACTION BUTTON LOGIC
// // =====================
// function action_btn(d, stale) {

//     if (stale) {
//         return `<button class="act-btn"
//             data-name="${d.name}"
//             data-field="qualification_status"
//             data-value="Stale">Escalate</button>`;
//     }

//     if (d.status === "Lead") {
//         return `<button class="act-btn"
//             data-name="${d.name}"
//             data-field="status"
//             data-value="Open">Open</button>`;
//     }

//     if (d.qualification_status === "Qualified") {
//         return `<button class="create-offer-btn"
//             data-lead="${d.name}">
//             Create Offer
//         </button>`;
//     }

//     if (d.qualification_status === "Unqualified") {
//         return `<button class="act-btn"
//             data-name="${d.name}"
//             data-field="qualification_status"
//             data-value="In Process">Start</button>`;
//     }

//     return `<button>Follow-up</button>`;
// }


// // =====================
// // EVENTS
// // =====================
// function bind_events() {

//     $(document).on("keyup change",
//         "#search-box, #stage-filter, #industry-filter, #owner-filter, #qualification-filter",
//         load_leads
//     );

//     $(document).on("click", "#new-lead-btn", () => {
//         frappe.set_route("app/lead-dashboard");
//     });

//     // 🔥 ACTION CLICK
//     $(document).on("click", ".act-btn", function () {

//     let name = $(this).data("name");
//     let action = $(this).data("action");

//     // 🎯 CREATE OFFER LOGIC
//     if (action === "create_offer") {

//         // Redirect to Quotation with Lead mapped
//         frappe.route_options = {
//             party_type: "Lead",
//             party_name: name
//         };

//         frappe.set_route("Form", "Quotation", "new-quotation");

//         return;
//     }

//     // 🔁 NORMAL FIELD UPDATE
//     let field = $(this).data("field");
//     let value = $(this).data("value");

//     frappe.call({
//         method: "frappe.client.set_value",
//         args: {
//             doctype: "Lead",
//             name: name,
//             fieldname: field,
//             value: value
//         },
//         callback: function () {
//             frappe.show_alert({ message: "Updated", indicator: "green" });
//             load_leads();
//         }
//     });

// });

// }








// // ============================================================
// // lead_management.js
// // Main Workbench Layout + Navigation
// // ============================================================

// frappe.pages['lead-management'].on_page_load = function(wrapper) {

//     let page = frappe.ui.make_app_page({
//         parent: wrapper,
//         title: '',
//         single_column: true
//     });

//     // HIDE ERP HEADER
//     $("body").addClass("no-navbar");
//     $(".navbar").hide();

//     $(wrapper).html(`

//         <div class="workbench-layout">

//             <!-- SIDEBAR -->
//             <div class="workbench-sidebar">

//                 <div class="sidebar-logo">
//                     <div class="logo-title">OneRIECO</div>
//                     <div class="logo-subtitle">Business Workbench</div>

//                     <div class="phase-badge">
//                         PHASE 1 DEMO
//                     </div>
//                 </div>

//                 <!-- SALES CRM -->
//                 <div class="sidebar-section">

//                     <div class="sidebar-heading">
//                         SALES CRM
//                     </div>

//                     <div class="nav-item active"
//                          data-view="dashboard">

//                         Dashboard

//                     </div>

//                     <div class="nav-item"
//                          data-view="lead-management">

//                         Lead Management

//                     </div>

//                     <div class="nav-item"
//                          data-view="new-enquiry">

//                         New Enquiry

//                     </div>

//                 </div>


//                 <!-- RFQ -->
//                 <div class="sidebar-section">

//                     <div class="sidebar-heading">
//                         RFQ MANAGEMENT
//                     </div>

//                     <div class="nav-item"
//                          data-view="rfq">

//                         RFQ Register

//                     </div>

//                     <div class="nav-item"
//                          data-view="new-rfq">

//                         New RFQ

//                     </div>

//                 </div>


//                 <!-- OFFERS -->
//                 <div class="sidebar-section">

//                     <div class="sidebar-heading">
//                         OFFER MANAGEMENT
//                     </div>

//                     <div class="nav-item"
//                          data-view="offers">

//                         Offers / Quotations

//                     </div>

//                     <div class="nav-item"
//                          data-view="offer-form">

//                         Create Offer

//                     </div>

//                     <div class="nav-item"
//                          data-view="offer-workflow">

//                         Offer Workflows

//                     </div>

//                 </div>


//                 <!-- ORDERS -->
//                 <div class="sidebar-section">

//                     <div class="sidebar-heading">
//                         ORDER BOOKING
//                     </div>

//                     <div class="nav-item"
//                          data-view="orders">

//                         Order Register

//                     </div>

//                     <div class="nav-item"
//                          data-view="new-order">

//                         New Order Booking

//                     </div>

//                 </div>

//             </div>


//             <!-- MAIN -->
//             <div class="workbench-main">

//                 <div id="dynamic-content"></div>

//             </div>

//         </div>

//     `);

//     bind_sidebar_navigation();

//     // DEFAULT PAGE
//     load_dashboard_content();
// };



// // ============================================================
// // SIDEBAR NAVIGATION
// // ============================================================

// function bind_sidebar_navigation() {

//     $(document).off("click", ".nav-item")
//     .on("click", ".nav-item", function() {

//         $(".nav-item").removeClass("active");

//         $(this).addClass("active");

//         let view = $(this).data("view");

//         switch(view) {

//             // DASHBOARD
//             case "dashboard":
//                 load_dashboard_content();
//                 break;

//             // LEADS
//             case "lead-management":
//                 load_lead_management_data();
//                 break;

//             case "new-enquiry":
//                 load_new_enquiry_page();
//                 break;

//             // RFQ
//             case "rfq":
//                 load_rfq_list();
//                 break;

//             case "new-rfq":
//                 load_new_rfq();
//                 break;

//             // OFFERS
//             case "offers":
//                 load_offer_register();
//                 break;

//             case "offer-form":
//                 load_create_offer();
//                 break;

//             case "offer-workflow":
//                 load_offer_workflow();
//                 break;

//             // ORDERS
//             case "orders":
//                 load_order_register_page();
//                 break;

//             case "new-order":
//                 load_new_order_booking();
//                 break;
//         }

//     });
// }
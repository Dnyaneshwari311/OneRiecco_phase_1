
// function load_offers_content() {

//     let lead = window.offer_list_filter_lead || null;

//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <div>
//                 <span class="page-title">Product Offers</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>
//         </div>

//         <div class="form-wrapper">
//             <div class="form-card">

//                 <!-- TABS -->
//                 <div class="tabs" style="padding:15px; border-bottom:1px solid #eee;">
//                     <span class="tab active" data-status="">All Offers</span>
//                     <span class="tab" data-status="Draft">Draft</span>
//                     <span class="tab" data-status="Submitted">Submitted</span>
//                     <span class="tab" data-status="Cancelled">Cancelled</span>
//                 </div>

//                 <!-- FILTER BAR -->
//                 <div style="padding:15px; display:flex; gap:10px;">
//                     <input id="offer-search" placeholder="Search offers..." class="custom-input" style="width:220px">
//                     <button class="btn-onerieco-primary" id="new-offer-btn">+ New Product Offer</button>
//                 </div>

//                 <!-- TABLE -->
//                 <div id="offer-table"></div>

//             </div>
//         </div>
//     `);

//     bind_offer_events();
//     load_offers_table(null, lead, "");
// }


// /* ===========================
//    LOAD TABLE
// =========================== */
// function load_offers_table(status, lead, search) {

//     let filters = [];

//     // STATUS (workflow_state is your real status field)
//     if (status) {
//         filters.push(["workflow_state", "=", status]);
//     }

//     // CUSTOMER FIXED FIELD
//     if (lead) {
//         filters.push(["customer_name", "=", lead]);
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Offer Details",
//             fields: [
//                 "name",
//                 "offer_no",
//                 "customer_name",
//                 "product",
//                 "offered_amount",
//                 "date",
//                 "workflow_state"
//             ],
//             filters: filters,
//             order_by: "creation desc"
//         },
//         callback: function (r) {

//             console.log("DATA:", r.message);

//             let data = r.message || [];

//             if (!data.length) {
//                 $("#offer-table").html(`
//                     <div style="padding:20px; text-align:center; color:#888;">
//                         No Product Offers Found
//                     </div>
//                 `);
//                 return;
//             }

//             let html = `
//             <table class="data-table">
//                 <thead>
//                     <tr>
//                         <th>Offer No</th>
//                         <th>Customer</th>
//                         <th>Product</th>
//                         <th>Amount</th>
//                         <th>Date</th>
//                         <th>Status</th>
//                         <th>Action</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//             `;

//             data.forEach(d => {

//                 html += `
//                 <tr>

//                     <td style="color:#2563eb; cursor:pointer"
//                         onclick="frappe.set_route('Form','Product Offer Details','${d.name}')">
//                         ${d.offer_no || d.name}
//                     </td>

//                     <td>${d.customer_name || '-'}</td>

//                     <td>${d.product || '-'}</td>

//                     <td>₹${d.offered_amount || 0}</td>

//                     <td>${d.date || '-'}</td>

//                     <td>${stage_badge(d.workflow_state)}</td>

//                     <td>
//                         <button onclick="frappe.set_route('Form','Product Offer Details','${d.name}')">
//                             Open
//                         </button>
//                     </td>

//                 </tr>
//                 `;
//             });

//             html += `</tbody></table>`;

//             $("#offer-table").html(html);
//         }
//     });
// }

// /* ===========================
//    EVENTS
// =========================== */
// function bind_offer_events() {

//     // Tabs
//     $(document).off("click", ".tab").on("click", ".tab", function () {

//         $(".tab").removeClass("active");
//         $(this).addClass("active");

//         let status = $(this).data("status") || null;
//         let lead = window.offer_list_filter_lead || null;

//         load_offers_table(status, lead, "");
//     });

//     // Search
//     let search_timeout;

//     $(document).off("keyup", "#offer-search").on("keyup", "#offer-search", function () {

//         clearTimeout(search_timeout);

//         let value = $(this).val();

//         search_timeout = setTimeout(() => {

//             let status = $(".tab.active").data("status") || null;
//             let lead = window.offer_list_filter_lead || null;

//             load_offers_table(status, lead, value);

//         }, 300);
//     });

//     // New Offer
//     $(document).off("click", "#new-offer-btn").on("click", "#new-offer-btn", function () {

//         frappe.route_options = {
//             customer: window.selected_lead_for_offer || ""
//         };

//         frappe.set_route("Form", "Product Offer Details", "new-product-offer-details");
//     });
// }


// /* ===========================
//    STATUS BADGE
// =========================== */
// function stage_badge(status) {

//     let color = "#3b82f6";

//     if (status === "Draft") color = "#94a3b8";
//     if (status === "Submitted") color = "#22c55e";
//     if (status === "Cancelled") color = "#ef4444";

//     return `<span class="badge-status" style="background:${color}">
//                 ${status || "Draft"}
//             </span>`;
// }



// /* ===========================
//    LOAD CONTENT
// =========================== */
// function load_offers_content() {

//     let lead = window.offer_list_filter_lead || null;

//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <div>
//                 <span class="page-title">Product Offers</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>
//         </div>

//         <div class="form-wrapper">
//             <div class="form-card">

//                 <div class="tabs" style="padding:15px; border-bottom:1px solid #eee; display:flex; gap:12px; align-items:center;">
//                     <span class="tab active" data-status="" style="cursor:pointer; padding:6px 12px; border-radius:4px;">All Offers <span id="count-all">(...)</span></span>
//                     <span class="tab" data-status="Draft" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Draft <span id="count-Draft">(...)</span></span>
//                     <span class="tab" data-status="Pending" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Pending <span id="count-Pending">(...)</span></span>
//                     <span class="tab" data-status="Submitted" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Submitted <span id="count-Submitted">(...)</span></span>
//                     <span class="tab" data-status="Won" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Won <span id="count-Won">(...)</span></span>
//                     <span class="tab" data-status="Lost" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Lost <span id="count-Lost">(...)</span></span>
//                 </div>

//                 <div style="padding:15px; display:flex; gap:10px;">
//                     <input id="offer-search" placeholder="Search offers..." class="custom-input" style="width:220px">
//                     <button class="btn-onerieco-primary" id="new-offer-btn">+ New Product Offer</button>
//                 </div>

//                 <div id="offer-table"></div>

//             </div>
//         </div>
//     `);

//     bind_offer_events();
//     load_offers_table(null, lead, "");
//     update_offer_counts(lead);
// }

// /* ===========================
//    UPDATE OFFER COUNTS
// =========================== */
// function update_offer_counts(lead_filter = null) {
//     let filters = [];
//     if (lead_filter) {
//         filters.push(["customer_name", "=", lead_filter]);
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Offer Details",
//             fields: ["workflow_state"],
//             filters: filters,
//             limit_page_length: 1000 // Ensures it covers all records
//         },
//         callback: function (r) {
//             let data = r.message || [];
//             let counts = {
//                 All: data.length,
//                 Draft: 0,
//                 "In Approval": 0,
//                 Submitted: 0,
//                 Won: 0,
//                 Lost: 0
//             };

//             data.forEach(d => {
//                 let state = d.workflow_state || "Draft";
//                 if (counts.hasOwnProperty(state)) {
//                     counts[state]++;
//                 }
//             });

//             $("#count-all").text(`(${counts.All})`);
//             $("#count-Draft").text(`(${counts.Draft})`);
//             $("#count-Pending").text(`(${counts["Pending"]})`);
//             $("#count-Submitted").text(`(${counts.Submitted})`);
//             $("#count-Won").text(`(${counts.Won})`);
//             $("#count-Lost").text(`(${counts.Lost})`);
//         }
//     });
// }



// /* ===========================
//    LOAD CONTENT
// =========================== */
// function load_offers_content() {

//     let lead = window.offer_list_filter_lead || null;

//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <div>
//                 <span class="page-title">Product Offers</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>
//         </div>

//         <div class="form-wrapper">
//             <div class="form-card">

//                 <div class="tabs" style="padding:15px; border-bottom:1px solid #eee; display:flex; gap:12px; align-items:center;">
//                     <span class="tab active" data-status="" style="cursor:pointer; padding:6px 12px; border-radius:4px;">All Offers <span id="count-all">(...)</span></span>
//                     <span class="tab" data-status="Pending" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Pending <span id="count-Pending">(...)</span></span>
//                     <span class="tab" data-status="Approved" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Approved <span id="count-Approved">(...)</span></span>
//                     <span class="tab" data-status="Revised" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Revised <span id="count-Revised">(...)</span></span>
//                     <span class="tab" data-status="Rejected" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Rejected <span id="count-Rejected">(...)</span></span>
//                 </div>

//                 <div style="padding:15px; display:flex; gap:10px;">
//                     <input id="offer-search" placeholder="Search offers..." class="custom-input" style="width:220px">
//                     <button class="btn-onerieco-primary" id="new-offer-btn">+ New Product Offer</button>
//                 </div>

//                 <div id="offer-table"></div>

//             </div>
//         </div>
//     `);

//     bind_offer_events();
//     load_offers_table(null, lead, "");
//     update_offer_counts(lead);
// }

// /* ===========================
//    UPDATE OFFER COUNTS
// =========================== */
// function update_offer_counts(lead_filter = null) {
//     let filters = [];
//     if (lead_filter) {
//         filters.push(["customer_name", "=", lead_filter]);
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Offer Details",
//             fields: ["workflow_state"],
//             filters: filters,
//             limit_page_length: 5000
//         },
//         callback: function (r) {
//             let data = r.message || [];
//             let counts = {
//                 All: data.length,
//                 Pending: 0,
//                 Approved: 0,
//                 Revised: 0,
//                 Rejected: 0,
//             };

//             data.forEach(d => {
//                 let state = d.workflow_state || "Draft";
//                 if (counts.hasOwnProperty(state)) {
//                     counts[state]++;
//                 }
//             });

//             $("#count-all").text(`(${counts.All})`);
//             $("#count-Pending").text(`(${counts.Pending})`);
//             $("#count-Approved").text(`(${counts.Approved})`);
//             $("#count-Revised").text(`(${counts.Revised})`);
//             $("#count-Rejected").text(`(${counts.Rejected})`);
//         }
//     });
// }

// /* ===========================
//    LOAD TABLE
// =========================== */
// function load_offers_table(status, lead, search) {
//     let filters = [];

//     if (status) {
//         filters.push(["workflow_state", "=", status]);
//     }
//     if (lead) {
//         filters.push(["customer_name", "=", lead]);
//     }
//     if (search) {
//         filters.push(["offer_no", "like", `%${search}%`]);
//     }

//     // Helper function to extract revision status
//     function get_version_display(offer_no) {
//         if (!offer_no) return '';
//         const match = offer_no.match(/-R(\d+)$/);
//         return match ? `R${match[1]}` : '';
//     }

//     // Helper to get badge style based on version
//     function get_version_badge(offer_no) {
//         let text = get_version_display(offer_no);
//         let color = text === '' ? '#64748b' : '#7c3aed';
        
//         return `<span style="background:${color}; color:white; padding:2px 6px; border-radius:4px; font-size: 11px;">
//                     ${text}
//                 </span>`;
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Offer Details",
//             fields: [
//                 "name",
//                 "offer_no",
//                 "customer_name",
//                 "product",
//                 "offered_amount",
//                 "date",
//                 "workflow_state"
//             ],
//             filters: filters,
//             order_by: "creation desc"
//         },
//         callback: function (r) {
//             let data = r.message || [];

//             if (!data.length) {
//                 $("#offer-table").html(`
//                     <div style="padding:20px; text-align:center; color:#888;">
//                         No Product Offers Found
//                     </div>
//                 `);
//                 return;
//             }

//             let html = `
//             <table class="data-table" style="width: 100%; border-collapse: collapse;">
//                 <thead>
//                     <tr>
//                         <th>Offer No</th>
//                         <th>Customer</th>
//                         <th>Product</th>
//                         <th>Amount</th>
//                         <th>Date</th>
//                         <th>Status</th>
//                         <th>Version</th>
//                         <th>Action</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//             `;

//             data.forEach(d => {
//                 let action_btn = `
//                     <button class="btn btn-secondary btn-xs" onclick="frappe.set_route('Form','Product Offer Details','${d.name}')">
//                         Open
//                     </button>
//                 `;

//                 // If the offer is approved, replace Open button with the Revise button
//                 if (d.workflow_state === "Approved") {
//                     action_btn = `
//                         <button class="btn btn-warning btn-xs" onclick="handle_table_revise('${d.name}', '${d.offer_no}')">
//                             Revise
//                         </button>
//                     `;
//                 }

//                 html += `
//                 <tr>
//                     <td style="color:#2563eb; cursor:pointer"
//                         onclick="frappe.set_route('Form','Product Offer Details','${d.name}')">
//                         ${d.offer_no || d.name}
//                     </td>
//                     <td>${d.customer_name || '-'}</td>
//                     <td>${d.product || '-'}</td>
//                     <td>₹${d.offered_amount || 0}</td>
//                     <td>${d.date || '-'}</td>
//                     <td>${stage_badge(d.workflow_state)}</td>
//                     <td>${get_version_badge(d.offer_no)}</td>
//                     <td>${action_btn}</td>
//                 </tr>
//                 `;
//             });

//             html += `</tbody></table>`;
//             $("#offer-table").html(html);
//         }
//     });
// }

// /* ===========================
//    EVENTS & REVISION ACTION
// =========================== */
// function bind_offer_events() {
//     $(document).off("click", ".tab").on("click", ".tab", function () {
//         $(".tab").removeClass("active");
//         $(this).addClass("active");

//         let status = $(this).data("status") || null;
//         let lead = window.offer_list_filter_lead || null;

//         load_offers_table(status, lead, "");
//     });

//     let search_timeout;
//     $(document).off("keyup", "#offer-search").on("keyup", "#offer-search", function () {
//         clearTimeout(search_timeout);
//         let value = $(this).val();

//         search_timeout = setTimeout(() => {
//             let status = $(".tab.active").data("status") || null;
//             let lead = window.offer_list_filter_lead || null;
//             load_offers_table(status, lead, value);
//         }, 300);
//     });

//     $(document).off("click", "#new-offer-btn").on("click", "#new-offer-btn", function () {
//         frappe.route_options = {
//             customer: window.selected_lead_for_offer || ""
//         };
//         frappe.set_route("Form", "Product Offer Details", "new-product-offer-details");
//     });
// }

// /* ===========================
//    TABLE REVISE ACTION
// =========================== */
// window.handle_table_revise = function(name, offer_no) {
//     frappe.confirm(
//         "Are you sure you want to revise this approved offer?",
//         function () {
//             // Fetch the entire document to copy all of its fields and values
//             frappe.call({
//                 method: "frappe.client.get",
//                 args: {
//                     doctype: "Product Offer Details",
//                     name: name
//                 },
//                 callback: function (r) {
//                     if (!r.message) return;
//                     let doc = r.message;
//                     let new_doc = {};

//                     // Copy fields (excluding system-managed fields)
//                     Object.keys(doc).forEach(fname => {
//                         if (["name", "owner", "creation", "modified", "modified_by", "idx", "docstatus"].includes(fname)) return;
//                         new_doc[fname] = doc[fname];
//                     });

//                     // Update version and status properties
//                     new_doc.workflow_state = "Pending";
//                     new_doc.offer_no = get_next_revision_offer_no(offer_no);

//                     // Insert the new revision
//                     frappe.call({
//                         method: "frappe.client.insert",
//                         args: {
//                             doc: {
//                                 doctype: "Product Offer Details",
//                                 ...new_doc
//                             }
//                         },
//                         callback: function (r) {
//                             if (r.message) {
//                                 let new_docname = r.message.name;
//                                 let update_data = { workflow_state: "Revised" };

//                                 // Mark the current version as 'Revised'
//                                 frappe.call({
//                                     method: "frappe.client.set_value",
//                                     args: {
//                                         doctype: "Product Offer Details",
//                                         name: name,
//                                         fieldname: update_data
//                                     },
//                                     callback: () => {
//                                         frappe.msgprint(`Offer ${offer_no} revised to new document ${new_doc.offer_no}`);

//                                         // Refresh the list tables
//                                         let current_status = $(".tab.active").data("status") || null;
//                                         let current_lead = window.offer_list_filter_lead || null;
//                                         let current_search = $("#offer-search").val() || "";

//                                         load_offers_table(current_status, current_lead, current_search);
//                                         update_offer_counts(current_lead);
//                                     }
//                                 });
//                             }
//                         }
//                     });
//                 }
//             });
//         }
//     );
// };

// /* ===========================
//    HELPER FUNCTIONS
// =========================== */
// function get_next_revision_offer_no(offer_no) {
//     if (!offer_no) return "";
//     const match = offer_no.match(/-R(\d+)$/);

//     if (!match) {
//         return `${offer_no}-R1`;
//     }

//     const current_rev = parseInt(match[1], 10);
//     return offer_no.replace(/-R\d+$/, `-R${current_rev + 1}`);
// }

// function stage_badge(status) {
//     let color = "#3b82f6";

//     if (status === "Draft") color = "#94a3b8";
//     if (status === "Submitted") color = "#22c55e";
//     if (status === "Pending") color = "#eab308";
//     if (status === "Won") color = "#16a34a";
//     if (status === "Lost") color = "#dc2626";
//     if (status === "Cancelled") color = "#ef4444";
//     if (status === "Revised") color = "#a855f7";

//     return `<span style="background:${color}; color:white; padding:4px 8px; border-radius:4px;">
//                 ${status || "Draft"}
//             </span>`;
// }






// /* ===========================
//    LOAD CONTENT
// =========================== */
// function load_offers_content() {

//     let lead = window.offer_list_filter_lead || null;

//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <div>
//                 <span class="page-title">Product Offers</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>
//         </div>

//         <div class="form-wrapper">
//             <div class="form-card">

//                 <div class="tabs" style="padding:15px; border-bottom:1px solid #eee; display:flex; gap:12px; align-items:center;">
//                     <span class="tab active" data-status="" style="cursor:pointer; padding:6px 12px; border-radius:4px;">All Offers <span id="count-all">(...)</span></span>
//                     <span class="tab" data-status="Pending" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Pending <span id="count-Pending">(...)</span></span>
//                     <span class="tab" data-status="Approved" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Approved <span id="count-Approved">(...)</span></span>
//                     <span class="tab" data-status="Revised" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Revised <span id="count-Revised">(...)</span></span>
//                     <span class="tab" data-status="Rejected" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Rejected <span id="count-Rejected">(...)</span></span>
//                 </div>

//                 <div style="padding:15px; display:flex; gap:10px;">
//                     <input id="offer-search" placeholder="Search offers..." class="custom-input" style="width:220px">
//                     <button class="btn-onerieco-primary" id="new-offer-btn">+ New Product Offer</button>
//                 </div>

//                 <div id="offer-table"></div>

//             </div>
//         </div>
//     `);

//     bind_offer_events();
//     load_offers_table(null, lead, "");
//     update_offer_counts(lead);
// }

// /* ===========================
//    UPDATE OFFER COUNTS
// =========================== */
// function update_offer_counts(lead_filter = null) {
//     let filters = [];
//     if (lead_filter) {
//         filters.push(["customer_name", "=", lead_filter]);
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Offer Details",
//             fields: ["workflow_state"],
//             filters: filters,
//             limit_page_length: 5000
//         },
//         callback: function (r) {
//             let data = r.message || [];
//             let counts = {
//                 All: data.length,
//                 Pending: 0,
//                 Approved: 0,
//                 Revised: 0,
//                 Rejected: 0,
//             };

//             data.forEach(d => {
//                 let state = d.workflow_state || "Draft";
//                 if (counts.hasOwnProperty(state)) {
//                     counts[state]++;
//                 }
//             });

//             $("#count-all").text(`(${counts.All})`);
//             $("#count-Pending").text(`(${counts.Pending})`);
//             $("#count-Approved").text(`(${counts.Approved})`);
//             $("#count-Revised").text(`(${counts.Revised})`);
//             $("#count-Rejected").text(`(${counts.Rejected})`);
//         }
//     });
// }

// /* ===========================
//    LOAD TABLE
// =========================== */
// function load_offers_table(status, lead, search) {
//     let filters = [];

//     if (status) {
//         filters.push(["workflow_state", "=", status]);
//     }
//     if (lead) {
//         filters.push(["customer_name", "=", lead]);
//     }
//     if (search) {
//         filters.push(["offer_no", "like", `%${search}%`]);
//     }

//     // Helper function to extract revision status
//     function get_version_display(offer_no) {
//         if (!offer_no) return '';
//         const match = offer_no.match(/-R(\d+)$/);
//         return match ? `R${match[1]}` : '';
//     }

//     // Helper to get badge style based on version
//     function get_version_badge(offer_no) {
//         let text = get_version_display(offer_no);
        
//         // If the offer is original and has no version, display nothing in the cell
//         if (!text) {
//             return ''; 
//         }
        
//         let color = '#7c3aed';
        
//         return `<span style="background:${color}; color:white; padding:2px 6px; border-radius:4px; font-size: 11px;">
//                     ${text}
//                 </span>`;
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Offer Details",
//             fields: [
//                 "name",
//                 "offer_no",
//                 "customer_name",
//                 "product",
//                 "offered_amount",
//                 "date",
//                 "workflow_state"
//             ],
//             filters: filters,
//             order_by: "creation desc"
//         },
//         callback: function (r) {
//             let data = r.message || [];

//             if (!data.length) {
//                 $("#offer-table").html(`
//                     <div style="padding:20px; text-align:center; color:#888;">
//                         No Product Offers Found
//                     </div>
//                 `);
//                 return;
//             }

//             let html = `
//             <table class="data-table" style="width: 100%; border-collapse: collapse;">
//                 <thead>
//                     <tr>
//                         <th>Offer No</th>
//                         <th>Customer</th>
//                         <th>Product</th>
//                         <th>Amount</th>
//                         <th>Date</th>
//                         <th>Status</th>
//                         <th>Version</th>
//                         <th>Action</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//             `;

//             data.forEach(d => {
//                 let action_btn = `
//                     <button class="btn btn-secondary btn-xs" onclick="frappe.set_route('Form','Product Offer Details','${d.name}')">
//                         Open
//                     </button>
//                 `;

//                 // If the offer is approved, replace Open button with the Revise button
//                 if (d.workflow_state === "Approved") {
//                     action_btn = `
//                         <button class="btn btn-warning btn-xs" onclick="handle_table_revise('${d.name}', '${d.offer_no}')">
//                             Revise
//                         </button>
//                     `;
//                 }

//                 html += `
//                 <tr>
//                     <td style="color:#2563eb; cursor:pointer"
//                         onclick="frappe.set_route('Form','Product Offer Details','${d.name}')">
//                         ${d.offer_no || d.name}
//                     </td>
//                     <td>${d.customer_name || '-'}</td>
//                     <td>${d.product || '-'}</td>
//                     <td>₹${d.offered_amount || 0}</td>
//                     <td>${d.date || '-'}</td>
//                     <td>${stage_badge(d.workflow_state)}</td>
//                     <td>${get_version_badge(d.offer_no)}</td>
//                     <td>${action_btn}</td>
//                 </tr>
//                 `;
//             });

//             html += `</tbody></table>`;
//             $("#offer-table").html(html);
//         }
//     });
// }

// /* ===========================
//    EVENTS & REVISION ACTION
// =========================== */
// function bind_offer_events() {
//     $(document).off("click", ".tab").on("click", ".tab", function () {
//         $(".tab").removeClass("active");
//         $(this).addClass("active");

//         let status = $(this).data("status") || null;
//         let lead = window.offer_list_filter_lead || null;

//         load_offers_table(status, lead, "");
//     });

//     let search_timeout;
//     $(document).off("keyup", "#offer-search").on("keyup", "#offer-search", function () {
//         clearTimeout(search_timeout);
//         let value = $(this).val();

//         search_timeout = setTimeout(() => {
//             let status = $(".tab.active").data("status") || null;
//             let lead = window.offer_list_filter_lead || null;
//             load_offers_table(status, lead, value);
//         }, 300);
//     });

//     $(document).off("click", "#new-offer-btn").on("click", "#new-offer-btn", function () {
//         frappe.route_options = {
//             customer: window.selected_lead_for_offer || ""
//         };
//         frappe.set_route("Form", "Product Offer Details", "new-product-offer-details");
//     });
// }

// /* ===========================
//    TABLE REVISE ACTION
// =========================== */
// window.handle_table_revise = function(name, offer_no) {
//     frappe.confirm(
//         "Are you sure you want to revise this approved offer?",
//         function () {
//             // Fetch the entire document to copy all of its fields and values
//             frappe.call({
//                 method: "frappe.client.get",
//                 args: {
//                     doctype: "Product Offer Details",
//                     name: name
//                 },
//                 callback: function (r) {
//                     if (!r.message) return;
//                     let doc = r.message;
//                     let new_doc = {};

//                     // Copy fields (excluding system-managed fields)
//                     Object.keys(doc).forEach(fname => {
//                         if (["name", "owner", "creation", "modified", "modified_by", "idx", "docstatus"].includes(fname)) return;
//                         new_doc[fname] = doc[fname];
//                     });

//                     // Update version and status properties
//                     new_doc.workflow_state = "Pending";
//                     new_doc.offer_no = get_next_revision_offer_no(offer_no);

//                     // Insert the new revision
//                     frappe.call({
//                         method: "frappe.client.insert",
//                         args: {
//                             doc: {
//                                 doctype: "Product Offer Details",
//                                 ...new_doc
//                             }
//                         },
//                         callback: function (r) {
//                             if (r.message) {
//                                 let new_docname = r.message.name;
//                                 let update_data = { workflow_state: "Revised" };

//                                 // Mark the current version as 'Revised'
//                                 frappe.call({
//                                     method: "frappe.client.set_value",
//                                     args: {
//                                         doctype: "Product Offer Details",
//                                         name: name,
//                                         fieldname: update_data
//                                     },
//                                     callback: () => {
//                                         frappe.msgprint(`Offer ${offer_no} revised to new document ${new_doc.offer_no}`);

//                                         // Refresh the list tables
//                                         let current_status = $(".tab.active").data("status") || null;
//                                         let current_lead = window.offer_list_filter_lead || null;
//                                         let current_search = $("#offer-search").val() || "";

//                                         load_offers_table(current_status, current_lead, current_search);
//                                         update_offer_counts(current_lead);
//                                     }
//                                 });
//                             }
//                         }
//                     });
//                 }
//             });
//         }
//     );
// };

// /* ===========================
//    HELPER FUNCTIONS
// =========================== */
// function get_next_revision_offer_no(offer_no) {
//     if (!offer_no) return "";
//     const match = offer_no.match(/-R(\d+)$/);

//     if (!match) {
//         return `${offer_no}-R1`;
//     }

//     const current_rev = parseInt(match[1], 10);
//     return offer_no.replace(/-R\d+$/, `-R${current_rev + 1}`);
// }

// function stage_badge(status) {
//     let color = "#3b82f6";

//     if (status === "Draft") color = "#94a3b8";
//     if (status === "Submitted") color = "#22c55e";
//     if (status === "Pending") color = "#eab308";
//     if(status === "Approved") color = "#16a34a";
//     if(status === "Rejected") color = "#dc2626";
//     if (status === "Cancelled") color = "#ef4444";
//     if (status === "Revised") color = "#a855f7";

//     return `<span style="background:${color}; color:white; padding:4px 8px; border-radius:4px;">
//                 ${status || "Draft"}
//             </span>`;
// }


/* ===========================
   LOAD CONTENT
=========================== */
function load_offers_content() {

    let lead = window.offer_list_filter_lead || null;

    $("#dynamic-content").html(`
        <div class="top-header">
            <div>
                <span class="page-title">Product Offers</span>
                <span class="fy-tag">FY 2025-26</span>
            </div>
        </div>

        <div class="form-wrapper">
            <div class="form-card">

                <div class="tabs" style="padding:15px; border-bottom:1px solid #eee; display:flex; gap:12px; align-items:center;">
                    <span class="tab active" data-status="" style="cursor:pointer; padding:6px 12px; border-radius:4px;">All Offers <span id="count-all">(...)</span></span>
                    <span class="tab" data-status="Pending" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Pending <span id="count-Pending">(...)</span></span>
                    <span class="tab" data-status="Approved" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Approved <span id="count-Approved">(...)</span></span>
                    <span class="tab" data-status="Revised" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Revised <span id="count-Revised">(...)</span></span>
                    <span class="tab" data-status="Rejected" style="cursor:pointer; padding:6px 12px; border-radius:4px;">Rejected <span id="count-Rejected">(...)</span></span>
                </div>

                <div style="padding:15px; display:flex; gap:10px;">
                    <input id="offer-search" placeholder="Search offers..." class="custom-input" style="width:220px">
                    <button class="btn-onerieco-primary" id="new-offer-btn">+ New Product Offer</button>
                </div>

                <div id="offer-table"></div>

            </div>
        </div>
    `);

    bind_offer_events();
    load_offers_table(null, lead, "");
    update_offer_counts(lead);
}

/* ===========================
   UPDATE OFFER COUNTS
=========================== */
function update_offer_counts(lead_filter = null) {

    let filters = [];
    if (lead_filter) {
        filters.push(["customer_name", "=", lead_filter]);
    }

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Product Offer Details",
            fields: ["workflow_state"],
            filters: filters,
            limit_page_length: 5000
        },
        callback: function (r) {

            let data = r.message || [];

            let counts = {
                All: data.length,
                Pending: 0,
                Approved: 0,
                Revised: 0,
                Rejected: 0,
            };

            data.forEach(d => {
                let state = d.workflow_state || "Draft";
                if (counts.hasOwnProperty(state)) {
                    counts[state]++;
                }
            });

            $("#count-all").text(`(${counts.All})`);
            $("#count-Pending").text(`(${counts.Pending})`);
            $("#count-Approved").text(`(${counts.Approved})`);
            $("#count-Revised").text(`(${counts.Revised})`);
            $("#count-Rejected").text(`(${counts.Rejected})`);
        }
    });
}

/* ===========================
   LOAD TABLE
=========================== */
function load_offers_table(status, lead, search) {

    let filters = [];

    if (status) {
        filters.push(["workflow_state", "=", status]);
    }
    if (lead) {
        filters.push(["customer_name", "=", lead]);
    }
    if (search) {
        filters.push(["offer_no", "like", `%${search}%`]);
    }

    function get_version_display(offer_no) {
        if (!offer_no) return '';
        const match = offer_no.match(/-R(\d+)$/);
        return match ? `R${match[1]}` : '';
    }

    function get_version_badge(offer_no) {
        let text = get_version_display(offer_no);

        if (!text) return '';

        return `
            <span style="background:#7c3aed; color:white; padding:2px 6px; border-radius:4px; font-size:11px;">
                ${text}
            </span>
        `;
    }

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Product Offer Details",
            fields: [
                "name",
                "offer_no",
                "customer_name",
                "product",
                "offered_amount",
                "date",
                "workflow_state"
            ],
            filters: filters,
            order_by: "creation desc"
        },
        callback: function (r) {

            let data = r.message || [];

            if (!data.length) {
                $("#offer-table").html(`
                    <div style="padding:20px; text-align:center; color:#888;">
                        No Product Offers Found
                    </div>
                `);
                return;
            }

            let html = `
            <table class="data-table" style="width:100%; border-collapse:collapse;">
                <thead>
                    <tr>
                        <th>Offer No</th>
                        <th>Customer</th>
                        <th>Product</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Version</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
            `;

            data.forEach(d => {

                let action_btn = `
                    <button class="btn btn-secondary btn-xs"
                        onclick="frappe.set_route('Form','Product Offer Details','${d.name}')">
                        Open
                    </button>
                `;

                // Pending → Approve / Reject
                if (d.workflow_state === "Pending") {

                    action_btn = `
                        <div style="display:flex; gap:6px;">

                            <button class="btn btn-success btn-xs"
                                onclick="update_offer_workflow('${d.name}', 'Approved')">
                                Approve
                            </button>

                            <button class="btn btn-danger btn-xs"
                                onclick="update_offer_workflow('${d.name}', 'Rejected')">
                                Reject
                            </button>

                        </div>
                    `;
                }

                // Approved → Revise
                if (d.workflow_state === "Approved") {

                    action_btn = `
                        <button class="btn btn-warning btn-xs"
                            onclick="handle_table_revise('${d.name}', '${d.offer_no}')">
                            Revise
                        </button>
                    `;
                }

                html += `
                <tr>
                    <td style="color:#2563eb; cursor:pointer"
                        onclick="frappe.set_route('Form','Product Offer Details','${d.name}')">
                        ${d.offer_no || d.name}
                    </td>
                    <td>${d.customer_name || '-'}</td>
                    <td>${d.product || '-'}</td>
                    <td>₹${d.offered_amount || 0}</td>
                    <td>${d.date || '-'}</td>
                    <td>${stage_badge(d.workflow_state)}</td>
                    <td>${get_version_badge(d.offer_no)}</td>
                    <td>${action_btn}</td>
                </tr>
                `;
            });

            html += `</tbody></table>`;
            $("#offer-table").html(html);
        }
    });
}

/* ===========================
   EVENTS
=========================== */
function bind_offer_events() {

    $(document).off("click", ".tab").on("click", ".tab", function () {

        $(".tab").removeClass("active");
        $(this).addClass("active");

        let status = $(this).data("status") || null;
        let lead = window.offer_list_filter_lead || null;

        load_offers_table(status, lead, "");
    });

    let search_timeout;

    $(document).off("keyup", "#offer-search").on("keyup", "#offer-search", function () {

        clearTimeout(search_timeout);

        let value = $(this).val();

        search_timeout = setTimeout(() => {

            let status = $(".tab.active").data("status") || null;
            let lead = window.offer_list_filter_lead || null;

            load_offers_table(status, lead, value);

        }, 300);
    });

    $(document).off("click", "#new-offer-btn").on("click", "#new-offer-btn", function () {

        frappe.route_options = {
            customer: window.selected_lead_for_offer || ""
        };

        frappe.set_route("Form", "Product Offer Details", "new-product-offer-details");
    });
}

/* ===========================
   WORKFLOW UPDATE (NEW)
=========================== */
window.update_offer_workflow = function(name, state) {

    frappe.confirm(
        `Are you sure you want to ${state} this offer?`,
        function () {

            frappe.call({
                method: "frappe.client.set_value",
                args: {
                    doctype: "Product Offer Details",
                    name: name,
                    fieldname: {
                        workflow_state: state
                    }
                },
                callback: function () {

                    frappe.msgprint(`Offer ${state} Successfully`);

                    let current_status = $(".tab.active").data("status") || null;
                    let current_lead = window.offer_list_filter_lead || null;
                    let current_search = $("#offer-search").val() || "";

                    load_offers_table(current_status, current_lead, current_search);
                    update_offer_counts(current_lead);
                }
            });

        }
    );
};

/* ===========================
   TABLE REVISE ACTION
=========================== */
window.handle_table_revise = function(name, offer_no) {

    frappe.confirm(
        "Are you sure you want to revise this approved offer?",
        function () {

            frappe.call({
                method: "frappe.client.get",
                args: {
                    doctype: "Product Offer Details",
                    name: name
                },
                callback: function (r) {

                    if (!r.message) return;

                    let doc = r.message;
                    let new_doc = {};

                    Object.keys(doc).forEach(fname => {
                        if (["name","owner","creation","modified","modified_by","idx","docstatus"].includes(fname)) return;
                        new_doc[fname] = doc[fname];
                    });

                    new_doc.workflow_state = "Pending";
                    new_doc.offer_no = get_next_revision_offer_no(offer_no);

                    frappe.call({
                        method: "frappe.client.insert",
                        args: {
                            doc: {
                                doctype: "Product Offer Details",
                                ...new_doc
                            }
                        },
                        callback: function () {

                            frappe.msgprint(`Offer revised successfully`);

                            let current_status = $(".tab.active").data("status") || null;
                            let current_lead = window.offer_list_filter_lead || null;
                            let current_search = $("#offer-search").val() || "";

                            load_offers_table(current_status, current_lead, current_search);
                            update_offer_counts(current_lead);
                        }
                    });
                }
            });
        }
    );
};

/* ===========================
   HELPERS
=========================== */
function get_next_revision_offer_no(offer_no) {
    if (!offer_no) return "";
    const match = offer_no.match(/-R(\d+)$/);

    if (!match) return `${offer_no}-R1`;

    return offer_no.replace(/-R\d+$/, `-R${parseInt(match[1]) + 1}`);
}

function stage_badge(status) {

    let color = "#3b82f6";

    if (status === "Draft") color = "#94a3b8";
    if (status === "Submitted") color = "#22c55e";
    if (status === "Pending") color = "#eab308";
    if (status === "Approved") color = "#16a34a";
    if (status === "Rejected") color = "#dc2626";
    if (status === "Cancelled") color = "#ef4444";
    if (status === "Revised") color = "#a855f7";

    return `
        <span style="background:${color}; color:white; padding:4px 8px; border-radius:4px;">
            ${status || "Draft"}
        </span>
    `;
}
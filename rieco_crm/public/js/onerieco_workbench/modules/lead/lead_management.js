// // =====================
// // LEAD MANAGEMENT VIEW
// // =====================
// function load_lead_management_content() {
//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <span class="page-title">Lead Management</span>
//             <div class="user-profile"><span class="avatar">LM</span><span class="user-text">Lead View</span></div>
//         </div>
//         <div class="form-wrapper">
//             <div class="form-card">
//                 <div style="display:flex; gap:12px; padding:15px; align-items:center; flex-wrap:wrap;">
//                     <input id="search-box" placeholder="Search company, contact..." class="custom-input" style="width:220px">
//                     <select id="stage-filter" class="custom-input" style="width:160px">
//                         <option value="">All Stages</option><option>Lead</option><option>Open</option><option>Replied</option>
//                         <option>Opportunity</option><option>Quotation</option><option>Converted</option>
//                     </select>
//                     <select id="industry-filter" class="custom-input" style="width:160px"><option value="">All Industries</option></select>
//                     <select id="owner-filter" class="custom-input" style="width:200px"><option value="">All Sales Engineers</option></select>
//                     <select id="qualification-filter" class="custom-input" style="width:180px">
//                         <option value="">All Qualification</option><option>Unqualified</option><option>In Process</option><option>Qualified</option><option>Stale</option>
//                     </select>
//                     <button class="btn-onerieco-primary" id="new-lead-btn">+ New Lead</button>
                    
//                 </div>
//                 <div id="lead-table" class="lead-table-wrapper"></div>
//             </div>
//         </div>
//     `);
    
//     load_filters();
//     load_leads();
//     bind_lead_management_events();
// }

// function load_filters() {
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: { doctype: "Industry Type", fields: ["name"] },
//         callback: r => {
//             let options = `<option value="">All Industries</option>`;
//             (r.message || []).forEach(d => { options += `<option value="${d.name}">${d.name}</option>`; });
//             $("#industry-filter").html(options);
//         }
//     });

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: { doctype: "User", fields: ["name", "full_name"], filters: { enabled: 1 } },
//         callback: r => {
//             let options = `<option value="">All Sales Engineers</option>`;
//             (r.message || []).forEach(u => { options += `<option value="${u.name}">${u.full_name || u.name}</option>`; });
//             $("#owner-filter").html(options);
//         }
//     });
// }

// function load_leads() {
//     let filters = [];
//     let or_filters = [];
//     let search_val = $("#search-box").val();

//     // 1. Static Filters (Dropdowns)
//     if ($("#stage-filter").val()) filters.push(["status", "=", $("#stage-filter").val()]);
//     if ($("#industry-filter").val()) filters.push(["industry", "=", $("#industry-filter").val()]);
//     if ($("#owner-filter").val()) filters.push(["lead_owner", "=", $("#owner-filter").val()]);
//     if ($("#qualification-filter").val()) filters.push(["qualification_status", "=", $("#qualification-filter").val()]);

//     // 2. Search Box Logic (OR filter for Company OR Contact Person)
//     if (search_val) {
//         or_filters = [
//             ["company_name", "like", `%${search_val}%`],
//             ["lead_name", "like", `%${search_val}%`],
//             ["name", "like", `%${search_val}%`] // Search by Lead ID too
//         ];
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: ["name","company_name","lead_name","status","industry","lead_owner","qualification_status","creation"],
//             filters: filters,
//             or_filters: or_filters, // This allows the "OR" logic for the search
//             order_by: "creation desc"
//         },
//         callback: function (r) {
//             let leads = r.message || [];
//             // ... the rest of your user_map logic remains the same ...
//             let users = [...new Set(leads.map(l => l.lead_owner).filter(Boolean))];
//             if (users.length > 0) {
//                 frappe.call({
//                     method: "frappe.client.get_list",
//                     args: { doctype: "User", fields: ["name","full_name"], filters: { name: ["in", users] } },
//                     callback: function (u) {
//                         let user_map = {};
//                         (u.message || []).forEach(x => { user_map[x.name] = x.full_name; });
//                         render_table(leads, user_map);
//                     }
//                 });
//             } else {
//                 render_table(leads, {});
//             }
//         }
//     });
// }

// function render_table(leads, user_map) {

//     frappe.db.get_single_value("Stale Lead Day", "stale_lead_days")
//     .then(stale_days => {

//         stale_days = parseInt(stale_days) || 7;

//         let html = `<table class="data-table"><thead>
//             <tr>
//                 <th>Lead ID</th>
//                 <th>Company</th>
//                 <th>Contact</th>
//                 <th>Industry</th>
//                 <th>Assigned To</th>
//                 <th>Stage</th>
//                 <th>Qualification</th>
//                 <th>Created On</th>
//                 <th>Age</th>
//                 <th>Status</th>
//                 <th>Action</th>
//             </tr></thead><tbody>`;

//         leads.forEach(d => {

//             // ✅ NORMALIZE VALUES (IMPORTANT FIX)
//             let status = (d.status || "").trim().toLowerCase();
//             let qualification = (d.qualification_status || "").trim().toLowerCase();

//             // ✅ AGE CALCULATION
//             let age = Math.floor(
//                 (new Date() - new Date(d.creation)) / (1000 * 60 * 60 * 24)
//             );

//             // ✅ CORRECT "NO ACTION" LOGIC
//             let is_untouched =
//                 (!qualification || qualification === "unqualified") &&
//                 (!status || status === "lead" || status === "open");

//             // ✅ FINAL STALE LOGIC (FIXED >=)
//             let stale = is_untouched && age >= stale_days;

//             let user_name = user_map[d.lead_owner] || d.lead_owner || "Unassigned";

//             html += `
//             <tr>
//                 <td onclick="frappe.set_route('Form','Lead','${d.name}')"
//                     style="cursor:pointer;color:#2563eb">
//                     ${d.name}
//                 </td>

//                 <td><b>${d.company_name || ''}</b></td>
//                 <td>${d.lead_name || ''}</td>
//                 <td>${d.industry || ''}</td>

//                 <td><b>${user_name}</b></td>

//                 <td>${badge(d.status)}</td>

//                 <td>${qualification_badge(d.qualification_status)}</td>

//                 <!-- CREATED -->
//                 <td>
//                     ${frappe.datetime.str_to_user(d.creation)}
//                 </td>

//                 <!-- AGE -->
//                 <td style="color:${stale ? '#ef4444' : '#64748b'};
//                            font-weight:${stale ? '700' : '400'}">
//                     ${age} days
//                 </td>

//                 <!-- STATUS -->
//                 <td style="color:${stale ? '#ef4444' : '#16a34a'};
//                            font-weight:600;">
//                     ${stale ? 'Stale (No Action)' : 'Active'}
//                 </td>

//                 <td>${action_btn(d, stale)}</td>
//             </tr>`;
//         });

//         $("#lead-table").html(html + "</tbody></table>");
//     });
// }
// // function action_btn(d, stale) {
// //     if (stale) return `<button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Stale">Escalate</button>`;
// //     if (d.status === "Lead") return `<button class="act-btn" data-name="${d.name}" data-field="status" data-value="Open">Open</button>`;
// //     if (d.qualification_status === "Qualified") {
// //     return `
// //         <button
// //             onclick="create_rfq_from_lead('${d.name}')"
// //             style="background:#ecfeff; color:#0891b2; border:none; padding:6px 12px; border-radius:20px; cursor:pointer;">
// //             Create RFQ
// //         </button>
// //     `;
// // }
// //    // ✅ FIX HERE
// //     return `<button class="act-btn" data-name="${d.name}" data-field="status" data-value="Replied">Follow-up</button>`;
// // }
// function action_btn(d, stale) {

//     // 🔴 STALE → Escalate
//     if (stale) {
//         return `<button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Stale">Escalate</button>`;
//     }

//     // 🟡 If not qualified yet → show qualification actions
//     if (!d.qualification_status || d.qualification_status === "Unqualified") {
//         return `
//             <button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="In Process">Start</button>
//             <button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Qualified">Qualify</button>
//         `;
//     }

//     // 🟢 If In Process → allow qualify/unqualify
//     if (d.qualification_status === "In Process") {
//         return `
//             <button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Qualified">Qualify</button>
//             <button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Unqualified">Reject</button>
//         `;
//     }

//     // 🟢 If Qualified → RFQ
//     if (d.qualification_status === "Qualified") {
//         return `
//             <button onclick="create_rfq_from_lead('${d.name}')"
//                 style="background:#ecfeff; color:#0891b2; border:none; padding:6px 12px; border-radius:20px; cursor:pointer;">
//                 Create RFQ
//             </button>
//         `;
//     }

//     // 🔵 Default fallback
//     return `<button class="act-btn" data-name="${d.name}" data-field="status" data-value="Replied">Follow-up</button>`;
// }


// function bind_lead_management_events() {
//     // 1. Handle Search and Filters
//     $(document).off("keyup change", "#search-box, #stage-filter, #industry-filter, #owner-filter, #qualification-filter");
//     $(document).on("keyup change", "#search-box, #stage-filter, #industry-filter, #owner-filter, #qualification-filter", load_leads);

//     // 2. Handle "+ New Lead" Button Click
//     $(document).off("click", "#new-lead-btn").on("click", "#new-lead-btn", function() {
//         load_view("new-lead");
//     });

//     // 3. Handle Status Updates (Open, Escalate, etc.)
//     $(document).off("click", ".act-btn").on("click", ".act-btn", function () {

//     let name = $(this).data("name");
//     let field = $(this).data("field") || "status";
//     let value = $(this).data("value") || "RFQ Created";

//     // 🔴 safety check
//     // if (!name) {
//     //     frappe.msgprint("Lead ID missing");
//     //     return;
//     // }

//     frappe.call({
//         method: "frappe.client.set_value",
//         args: { 
//             doctype: "Lead",
//             name: name,
//             fieldname: field,
//             value: value
//         },
//         callback: () => { 
//             frappe.show_alert({message: __("Lead Updated"), indicator: "green"}); 
//             load_leads(); 
//         }
//     });

// });
//     $(document).off("click", ".create-offer-btn").on("click", ".create-offer-btn", function () {

//     let lead = $(this).data("lead");

//     // store only for NEW OFFER (not for filtering list)
//     window.selected_lead_for_offer = lead;

//     // CLEAR filter for listing
//     window.offer_list_filter_lead = null;

//     load_view("offers");
// });
// }







// // =====================
// // LEAD MANAGEMENT VIEW
// // =====================
// function load_lead_management_content() {
//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <span class="page-title">Lead Management</span>
            
//         </div>
//         <div class="form-wrapper">
//             <div class="form-card">
//                 <div style="display:flex; gap:12px; padding:15px; align-items:center; flex-wrap:wrap;">
//                     <input id="search-box" placeholder="Search company, contact..." class="custom-input" style="width:220px">
//                     <select id="stage-filter" class="custom-input" style="width:160px">
//                         <option value="">All Stages</option><option>Lead</option><option>Open</option><option>Replied</option>
//                         <option>Opportunity</option><option>Quotation</option><option>Converted</option>
//                     </select>
//                     <select id="industry-filter" class="custom-input" style="width:160px"><option value="">All Industries</option></select>
//                     <select id="owner-filter" class="custom-input" style="width:200px"><option value="">All Sales Engineers</option></select>
//                     <select id="qualification-filter" class="custom-input" style="width:180px">
//                         <option value="">All Qualification</option><option>Unqualified</option><option>In Process</option><option>Qualified</option><option>Stale</option>
//                     </select>
//                     <button class="btn-onerieco-primary" id="new-lead-btn">+ New Enquiry</button>
                    
//                 </div>
//                 <div id="lead-table" class="lead-table-wrapper"></div>
//             </div>
//         </div>
//     `);
    
//     load_filters();
//     load_leads();
//     bind_lead_management_events();
// }

// function load_filters() {
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: { doctype: "Industry Type", fields: ["name"] },
//         callback: r => {
//             let options = `<option value="">All Industries</option>`;
//             (r.message || []).forEach(d => { options += `<option value="${d.name}">${d.name}</option>`; });
//             $("#industry-filter").html(options);
//         }
//     });

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: { doctype: "User", fields: ["name", "full_name"], filters: { enabled: 1 } },
//         callback: r => {
//             let options = `<option value="">All Sales Engineers</option>`;
//             (r.message || []).forEach(u => { options += `<option value="${u.name}">${u.full_name || u.name}</option>`; });
//             $("#owner-filter").html(options);
//         }
//     });
// }

// function load_leads() {
//     let filters = [];
//     let or_filters = [];
//     let search_val = $("#search-box").val();

//     // 1. Static Filters (Dropdowns)
//     if ($("#stage-filter").val()) filters.push(["status", "=", $("#stage-filter").val()]);
//     if ($("#industry-filter").val()) filters.push(["industry", "=", $("#industry-filter").val()]);
//     if ($("#owner-filter").val()) filters.push(["lead_owner", "=", $("#owner-filter").val()]);
//     if ($("#qualification-filter").val()) filters.push(["qualification_status", "=", $("#qualification-filter").val()]);

//     // 2. Search Box Logic
//     if (search_val) {
//         or_filters = [
//             ["company_name", "like", `%${search_val}%`],
//             ["lead_name", "like", `%${search_val}%`],
//             ["name", "like", `%${search_val}%`] // Search by Lead ID too
//         ];
//     }

//     // Callback that runs after fetching the environment stale days
//     const fetchLeads = (stale_days) => {
//         frappe.call({
//             method: "frappe.client.get_list",
//             args: {
//                 doctype: "Lead",
//                 fields: ["name","company_name","lead_name","status","industry","lead_owner","qualification_status","creation"],
//                 filters: filters,
//                 or_filters: or_filters,
//                 order_by: "creation desc"
//             },
//             callback: function (r) {
//                 let leads = r.message || [];
//                 let users = [...new Set(leads.map(l => l.lead_owner).filter(Boolean))];
                
//                 if (users.length > 0) {
//                     frappe.call({
//                         method: "frappe.client.get_list",
//                         args: { doctype: "User", fields: ["name","full_name"], filters: { name: ["in", users] } },
//                         callback: function (u) {
//                             let user_map = {};
//                             (u.message || []).forEach(x => { user_map[x.name] = x.full_name; });
//                             render_table(leads, user_map, stale_days);
//                         }
//                     });
//                 } else {
//                     render_table(leads, {}, stale_days);
//                 }
//             }
//         });
//     };

//     // 3. Get Stale Days From `Stale Lead Day` DocType (Standard DocType)
//     frappe.db.get_list("Stale Lead Day", {
//         fields: ["stale_lead_days"],
//         limit: 1
//     })
//     .then(res => {
//         let stale_days = 7;
//         if (res && res.length > 0) {
//             stale_days = parseInt(res[0].stale_lead_days) || 7;
//         }
//         fetchLeads(stale_days);
//     })
//     .catch(err => {
//         console.error("Unable to fetch stale lead days, defaulting to 7.", err);
//         fetchLeads(7);
//     });
// }

// function render_table(leads, user_map, stale_days) {
//     let html = `<table class="data-table"><thead>
//         <tr>
//             <th>Lead ID</th>
//             <th>Company</th>
//             <th>Contact</th>
//             <th>Industry</th>
//             <th>Assigned To</th>
//             <th>Stage</th>
//             <th>Qualification</th>
//             <th>Created On</th>
//             <th>Age</th>
//             <th>Status</th>
//             <th>Action</th>
//         </tr></thead><tbody>`;

//     leads.forEach(d => {

//         // ✅ NORMALIZE VALUES
//         let status = (d.status || "").trim().toLowerCase();
//         let qualification = (d.qualification_status || "").trim().toLowerCase();

//         // ✅ AGE CALCULATION
//         let age = Math.floor(
//             (new Date() - new Date(d.creation)) / (1000 * 60 * 60 * 24)
//         );

//         // ✅ CORRECT "NO ACTION" LOGIC
//         let is_untouched =
//             (!qualification || qualification === "unqualified") &&
//             (!status || status === "lead" || status === "open");

//         // ✅ FINAL STALE LOGIC (Dynamic stale_days parameter)
//         let stale = is_untouched && age >= stale_days;
//         let user_name = user_map[d.lead_owner] || d.lead_owner || "Unassigned";

//         html += `
//         <tr>
//             <td onclick="frappe.set_route('Form','Lead','${d.name}')"
//                 style="cursor:pointer;color:#2563eb">
//                 ${d.name}
//             </td>

//             <td><b>${d.company_name || ''}</b></td>
//             <td>${d.lead_name || ''}</td>
//             <td>${d.industry || ''}</td>

//             <td><b>${user_name}</b></td>

//             <td>${badge(d.status)}</td>

//             <td>${qualification_badge(d.qualification_status)}</td>

//             <td>
//                 ${frappe.datetime.str_to_user(d.creation)}
//             </td>

//             <td style="color:${stale ? '#ef4444' : '#64748b'};
//                        font-weight:${stale ? '700' : '400'}">
//                 ${age} days
//             </td>

//             <td style="color:${stale ? '#ef4444' : '#16a34a'};
//                        font-weight:600;">
//                 ${stale ? 'Stale (No Action)' : 'Active'}
//             </td>

//             <td>${action_btn(d, stale)}</td>
//         </tr>`;
//     });

//     $("#lead-table").html(html + "</tbody></table>");
// }

// function action_btn(d, stale) {
//     // 🔴 STALE → Escalate
//     if (stale) {
//         return `<button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Stale">Escalate</button>`;
//     }

//     // 🟡 If not qualified yet → show qualification actions
//     if (!d.qualification_status || d.qualification_status === "Unqualified") {
//         return `
//             <button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="In Process">Start</button>
//             <button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Qualified">Qualify</button>
//         `;
//     }

//     // 🟢 If In Process → allow qualify/unqualify
//     if (d.qualification_status === "In Process") {
//         return `
//             <button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Qualified">Qualify</button>
//             <button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Unqualified">Reject</button>
//         `;
//     }

//     // 🟢 If Qualified → RFQ
//     if (d.qualification_status === "Qualified") {
//         return `
//             <button onclick="create_rfq_from_lead('${d.name}')"
//                 style="background:#ecfeff; color:#0891b2; border:none; padding:6px 12px; border-radius:20px; cursor:pointer;">
//                 Create RFQ
//             </button>
//         `;
//     }

//     // 🔵 Default fallback
//     return `<button class="act-btn" data-name="${d.name}" data-field="status" data-value="Replied">Follow-up</button>`;
// }

// function bind_lead_management_events() {
//     // 1. Handle Search and Filters
//     $(document).off("keyup change", "#search-box, #stage-filter, #industry-filter, #owner-filter, #qualification-filter");
//     $(document).on("keyup change", "#search-box, #stage-filter, #industry-filter, #owner-filter, #qualification-filter", load_leads);

//     // 2. Handle "+ New Lead" Button Click
//     $(document).off("click", "#new-lead-btn").on("click", "#new-lead-btn", function() {
//         load_view("new-enquiry");
//     });

//     // 3. Handle Status Updates (Open, Escalate, etc.)
//     $(document).off("click", ".act-btn").on("click", ".act-btn", function () {
//         let name = $(this).data("name");
//         let field = $(this).data("field") || "status";
//         let value = $(this).data("value") || "RFQ Created";

//         frappe.call({
//             method: "frappe.client.set_value",
//             args: { 
//                 doctype: "Lead",
//                 name: name,
//                 fieldname: field,
//                 value: value
//             },
//             callback: () => { 
//                 frappe.show_alert({message: __("Lead Updated"), indicator: "green"}); 
//                 load_leads(); 
//             }
//         });
//     });

//     $(document).off("click", ".create-offer-btn").on("click", ".create-offer-btn", function () {
//         let lead = $(this).data("lead");
//         window.selected_lead_for_offer = lead;
//         window.offer_list_filter_lead = null;
//         load_view("offers");
//     });
// }






// // =====================
// // LEAD MANAGEMENT VIEW
// // =====================
// function load_lead_management_content() {

//     $("#dynamic-content").html(`

//         <div class="top-header">
//             <span class="page-title">Lead Management</span>
//         </div>

//         <div class="form-wrapper">

//             <div class="form-card">

//                 <div style="display:flex; gap:12px; padding:15px; align-items:center; flex-wrap:wrap;">

//                     <input id="search-box"
//                         placeholder="Search company, contact..."
//                         class="custom-input"
//                         style="width:220px">

//                     <select id="stage-filter"
//                         class="custom-input"
//                         style="width:160px">

//                         <option value="">All Stages</option>
//                         <option>Lead</option>
//                         <option>Open</option>
//                         <option>Replied</option>
//                         <option>Opportunity</option>
//                         <option>Quotation</option>
//                         <option>Converted</option>

//                     </select>

//                     <select id="industry-filter"
//                         class="custom-input"
//                         style="width:160px">

//                         <option value="">All Industries</option>

//                     </select>

//                     <select id="owner-filter"
//                         class="custom-input"
//                         style="width:200px">

//                         <option value="">All Sales Engineers</option>

//                     </select>

//                     <select id="regional-manager-filter"
//                         class="custom-input"
//                         style="width:220px">

//                         <option value="">All Regional Managers</option>

//                     </select>

//                     <select id="sales-person-filter"
//                         class="custom-input"
//                         style="width:220px">

//                         <option value="">
//                             All Sales Persons
//                         </option>

//                     </select>

//                     <select id="qualification-filter"
//                         class="custom-input"
//                         style="width:180px">

//                         <option value="">All Qualification</option>
//                         <option>Unqualified</option>
//                         <option>In Process</option>
//                         <option>Qualified</option>
//                         <option>Stale</option>

//                     </select>

//                     <button class="btn-onerieco-primary"
//                         id="new-lead-btn">

//                         + New Enquiry

//                     </button>

//                 </div>

//                 <div id="lead-table"
//                     class="lead-table-wrapper"></div>

//             </div>

//         </div>
//     `);

//     load_filters();
//     load_leads();
//     bind_lead_management_events();
// }

// // =====================
// // LOAD FILTERS
// // =====================
// function load_filters() {

//     // INDUSTRY
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Industry Type",
//             fields: ["name"]
//         },
//         callback: r => {

//             let options = `<option value="">All Industries</option>`;

//             (r.message || []).forEach(d => {

//                 options += `
//                     <option value="${d.name}">
//                         ${d.name}
//                     </option>
//                 `;
//             });

//             $("#industry-filter").html(options);
//         }
//     });

//     // SALES ENGINEERS
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "User",
//             fields: ["name", "full_name"],
//             filters: {
//                 enabled: 1
//             }
//         },
//         callback: r => {

//             let options = `
//                 <option value="">
//                     All Sales Engineers
//                 </option>
//             `;

//             (r.message || []).forEach(u => {

//                 options += `
//                     <option value="${u.name}">
//                         ${u.full_name || u.name}
//                     </option>
//                 `;
//             });

//             $("#owner-filter").html(options);
//         }
//     });

//     // REGIONAL MANAGERS
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "User",
//             fields: ["name", "full_name"],
//             filters: {
//                 enabled: 1
//             }
//         },
//         callback: r => {

//             let options = `
//                 <option value="">
//                     All Regional Managers
//                 </option>
//             `;

//             (r.message || []).forEach(u => {

//                 options += `
//                     <option value="${u.name}">
//                         ${u.full_name || u.name}
//                     </option>
//                 `;
//             });

//             $("#regional-manager-filter").html(options);
//         }
//     });

//     // SALES PERSON
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "User",
//             fields: ["name", "full_name"],
//             filters: {
//                 enabled: 1
//             }
//         },
//         callback: r => {

//             let options = `
//                 <option value="">
//                     All Sales Persons
//                 </option>
//             `;

//             (r.message || []).forEach(u => {

//                 options += `
//                     <option value="${u.name}">
//                         ${u.full_name || u.name}
//                     </option>
//                 `;
//             });

//             $("#sales-person-filter").html(options);
//         }
//     });
// }

// // =====================
// // LOAD LEADS
// // =====================
// function load_leads() {

//     let filters = [];
//     let or_filters = [];

//     let search_val = $("#search-box").val();

//     // =====================
//     // DROPDOWN FILTERS
//     // =====================

//     if ($("#stage-filter").val()) {

//         filters.push([
//             "status",
//             "=",
//             $("#stage-filter").val()
//         ]);
//     }

//     if ($("#industry-filter").val()) {

//         filters.push([
//             "industry",
//             "=",
//             $("#industry-filter").val()
//         ]);
//     }

//     if ($("#owner-filter").val()) {

//         filters.push([
//             "lead_owner",
//             "=",
//             $("#owner-filter").val()
//         ]);
//     }

//     if ($("#regional-manager-filter").val()) {

//         filters.push([
//             "custom_regional_manager",
//             "=",
//             $("#regional-manager-filter").val()
//         ]);
//     }

//     if ($("#sales-person-filter").val()) {

//         filters.push([
//             "custom_sales_person",
//             "=",
//             $("#sales-person-filter").val()
//         ]);
//     }

//     if ($("#qualification-filter").val()) {

//         filters.push([
//             "qualification_status",
//             "=",
//             $("#qualification-filter").val()
//         ]);
//     }

//     // =====================
//     // SEARCH
//     // =====================

//     if (search_val) {

//         or_filters = [

//             [
//                 "company_name",
//                 "like",
//                 `%${search_val}%`
//             ],

//             [
//                 "lead_name",
//                 "like",
//                 `%${search_val}%`
//             ],

//             [
//                 "name",
//                 "like",
//                 `%${search_val}%`
//             ]
//         ];
//     }

//     // =====================
//     // FETCH LEADS
//     // =====================

//     const fetchLeads = (stale_days) => {

//         frappe.call({

//             method: "frappe.client.get_list",

//             args: {

//                 doctype: "Lead",

//                 fields: [
//                     "name",
//                     "company_name",
//                     "lead_name",
//                     "status",
//                     "industry",
//                     "lead_owner",
//                     "custom_regional_manager",
//                     "custom_sales_person",
//                     "qualification_status",
//                     "creation"
//                 ],

//                 filters: filters,
//                 or_filters: or_filters,

//                 order_by: "creation desc"
//             },

//             callback: function (r) {

//                 let leads = r.message || [];

//                 // USER LIST
//                 let users = [

//                     ...new Set(

//                         leads.flatMap(l => [

//                             l.lead_owner,
//                             l.custom_regional_manager,
//                             l.custom_sales_person

//                         ]).filter(Boolean)
//                     )
//                 ];

//                 // FETCH USER FULL NAMES
//                 if (users.length > 0) {

//                     frappe.call({

//                         method: "frappe.client.get_list",

//                         args: {

//                             doctype: "User",

//                             fields: [
//                                 "name",
//                                 "full_name"
//                             ],

//                             filters: {
//                                 name: ["in", users]
//                             }
//                         },

//                         callback: function (u) {

//                             let user_map = {};

//                             (u.message || []).forEach(x => {

//                                 user_map[x.name] = x.full_name;
//                             });

//                             render_table(
//                                 leads,
//                                 user_map,
//                                 stale_days
//                             );
//                         }
//                     });

//                 } else {

//                     render_table(
//                         leads,
//                         {},
//                         stale_days
//                     );
//                 }
//             }
//         });
//     };

//     // =====================
//     // STALE DAYS
//     // =====================

//     frappe.db.get_list("Stale Lead Day", {

//         fields: ["stale_lead_days"],
//         limit: 1

//     })

//     .then(res => {

//         let stale_days = 7;

//         if (res && res.length > 0) {

//             stale_days =
//                 parseInt(res[0].stale_lead_days) || 7;
//         }

//         fetchLeads(stale_days);
//     })

//     .catch(err => {

//         console.error(
//             "Unable to fetch stale lead days",
//             err
//         );

//         fetchLeads(7);
//     });
// }

// // =====================
// // RENDER TABLE
// // =====================
// function render_table(
//     leads,
//     user_map,
//     stale_days
// ) {

//     let html = `

//         <table class="data-table">

//             <thead>

//                 <tr>

//                     <th>Lead ID</th>
//                     <th>Company</th>
//                     <th>Contact</th>
//                     <th>Industry</th>
//                     <th>Assigned To</th>
//                     <th>Regional Manager</th>
//                     <th>Sales Person</th>
//                     <th>Stage</th>
//                     <th>Qualification</th>
//                     <th>Created On</th>
//                     <th>Age</th>
//                     <th>Status</th>
//                     <th>Action</th>

//                 </tr>

//             </thead>

//             <tbody>
//     `;

//     leads.forEach(d => {

//         // STATUS
//         let status =
//             (d.status || "")
//             .trim()
//             .toLowerCase();

//         // QUALIFICATION
//         let qualification =
//             (d.qualification_status || "")
//             .trim()
//             .toLowerCase();

//         // AGE
//         let age = Math.floor(

//             (new Date() - new Date(d.creation))
//             /
//             (1000 * 60 * 60 * 24)
//         );

//         // NO ACTION
//         let is_untouched =

//             (!qualification ||
//              qualification === "unqualified")

//             &&

//             (!status ||
//              status === "lead" ||
//              status === "open");

//         // STALE
//         let stale =
//             is_untouched &&
//             age >= stale_days;

//         // USER NAME
//         let user_name =
//             user_map[d.lead_owner]
//             || d.lead_owner
//             || "Unassigned";

//         // REGIONAL MANAGER
//         let regional_manager =
//             user_map[d.custom_regional_manager]
//             || d.custom_regional_manager
//             || "Unassigned";

//         // SALES PERSON
//         let sales_person =
//             user_map[d.custom_sales_person]
//             || d.custom_sales_person
//             || "Unassigned";

//         html += `

//             <tr>

//                 <td
//                     onclick="frappe.set_route(
//                         'Form',
//                         'Lead',
//                         '${d.name}'
//                     )"

//                     style="
//                         cursor:pointer;
//                         color:#2563eb;
//                     ">

//                     ${d.name}

//                 </td>

//                 <td>
//                     <b>${d.company_name || ''}</b>
//                 </td>

//                 <td>
//                     ${d.lead_name || ''}
//                 </td>

//                 <td>
//                     ${d.industry || ''}
//                 </td>

//                 <td>
//                     <b>${user_name}</b>
//                 </td>

//                 <td>
//                     <b>${regional_manager}</b>
//                 </td>

//                 <td>
//                     <b>${sales_person}</b>
//                 </td>

//                 <td>
//                     ${badge(d.status)}
//                 </td>

//                 <td>
//                     ${qualification_badge(
//                         d.qualification_status
//                     )}
//                 </td>

//                 <td>
//                     ${frappe.datetime.str_to_user(
//                         d.creation
//                     )}
//                 </td>

//                 <td
//                     style="
//                         color:${stale ? '#ef4444' : '#64748b'};
//                         font-weight:${stale ? '700' : '400'};
//                     ">

//                     ${age} days

//                 </td>

//                 <td
//                     style="
//                         color:${stale ? '#ef4444' : '#16a34a'};
//                         font-weight:600;
//                     ">

//                     ${stale
//                         ? 'Stale (No Action)'
//                         : 'Active'
//                     }

//                 </td>

//                 <td>
//                     ${action_btn(d, stale)}
//                 </td>

//             </tr>
//         `;
//     });

//     html += `
//             </tbody>
//         </table>
//     `;

//     $("#lead-table").html(html);
// }

// // =====================
// // ACTION BUTTONS
// // =====================
// function action_btn(d, stale) {

//     // STALE
//     if (stale) {

//         return `
//             <button class="act-btn"
//                 data-name="${d.name}"
//                 data-field="qualification_status"
//                 data-value="Stale">

//                 Escalate

//             </button>
//         `;
//     }

//     // UNQUALIFIED
//     if (
//         !d.qualification_status
//         ||
//         d.qualification_status === "Unqualified"
//     ) {

//         return `

//             <button class="act-btn"
//                 data-name="${d.name}"
//                 data-field="qualification_status"
//                 data-value="In Process">

//                 Start

//             </button>

//             <button class="act-btn"
//                 data-name="${d.name}"
//                 data-field="qualification_status"
//                 data-value="Qualified">

//                 Qualify

//             </button>
//         `;
//     }

//     // IN PROCESS
//     if (
//         d.qualification_status === "In Process"
//     ) {

//         return `

//             <button class="act-btn"
//                 data-name="${d.name}"
//                 data-field="qualification_status"
//                 data-value="Qualified">

//                 Qualify

//             </button>

//             <button class="act-btn"
//                 data-name="${d.name}"
//                 data-field="qualification_status"
//                 data-value="Unqualified">

//                 Reject

//             </button>
//         `;
//     }

//     // QUALIFIED
//     if (
//         d.qualification_status === "Qualified"
//     ) {

//         return `
//             <button
//                 onclick="create_rfq_from_lead('${d.name}')"

//                 style="
//                     background:#ecfeff;
//                     color:#0891b2;
//                     border:none;
//                     padding:6px 12px;
//                     border-radius:20px;
//                     cursor:pointer;
//                 ">

//                 Create RFQ

//             </button>
//         `;
//     }

//     // DEFAULT
//     return `
//         <button class="act-btn"
//             data-name="${d.name}"
//             data-field="status"
//             data-value="Replied">

//             Follow-up

//         </button>
//     `;
// }

// // =====================
// // EVENTS
// // =====================
// function bind_lead_management_events() {

//     // FILTERS
//     $(document).off(
//         "keyup change",
//         "#search-box, #stage-filter, #industry-filter, #owner-filter, #regional-manager-filter, #sales-person-filter, #qualification-filter"
//     );

//     $(document).on(
//         "keyup change",
//         "#search-box, #stage-filter, #industry-filter, #owner-filter, #regional-manager-filter, #sales-person-filter, #qualification-filter",
//         load_leads
//     );

//     // NEW LEAD
//     $(document)
//         .off("click", "#new-lead-btn")
//         .on("click", "#new-lead-btn", function() {

//             load_view("new-enquiry");
//         });

//     // ACTION BUTTON
//     $(document)
//         .off("click", ".act-btn")
//         .on("click", ".act-btn", function () {

//             let name = $(this).data("name");

//             let field =
//                 $(this).data("field")
//                 || "status";

//             let value =
//                 $(this).data("value")
//                 || "RFQ Created";

//             frappe.call({

//                 method: "frappe.client.set_value",

//                 args: {

//                     doctype: "Lead",

//                     name: name,

//                     fieldname: field,

//                     value: value
//                 },

//                 callback: () => {

//                     frappe.show_alert({
//                         message: __("Lead Updated"),
//                         indicator: "green"
//                     });

//                     load_leads();
//                 }
//             });
//         });

//     // CREATE OFFER
//     $(document)
//         .off("click", ".create-offer-btn")
//         .on("click", ".create-offer-btn", function () {

//             let lead =
//                 $(this).data("lead");

//             window.selected_lead_for_offer = lead;

//             window.offer_list_filter_lead = null;

//             load_view("offers");
//         });
// }


// =====================
// LEAD MANAGEMENT VIEW
// =====================
function load_lead_management_content() {

    $("#dynamic-content").html(`

        <div class="top-header">
            <span class="page-title">Lead Management</span>
        </div>

        <div class="form-wrapper">

            <div class="form-card">

                <div style="
                    display:flex;
                    gap:12px;
                    padding:15px;
                    align-items:center;
                    flex-wrap:wrap;
                ">

                    <input id="search-box"
                        placeholder="Search company, contact..."
                        class="custom-input"
                        style="width:220px">

                    <select id="stage-filter"
                        class="custom-input"
                        style="width:160px">

                        <option value="">All Stages</option>
                        <option>Lead</option>
                        <option>Open</option>
                        <option>Replied</option>
                        <option>Opportunity</option>
                        <option>Quotation</option>
                        <option>Converted</option>

                    </select>

                    <select id="industry-filter"
                        class="custom-input"
                        style="width:160px">

                        <option value="">All Industries</option>

                    </select>

                    <select id="regional-manager-filter"
                        class="custom-input"
                        style="width:220px">

                        <option value="">All Regional Managers</option>

                    </select>

                    <select id="sales-person-filter"
                        class="custom-input"
                        style="width:220px">

                        <option value="">
                            All Sales Persons
                        </option>

                    </select>

                    <select id="qualification-filter"
                        class="custom-input"
                        style="width:180px">

                        <option value="">All Qualification</option>
                        <option>Unqualified</option>
                        <option>In Process</option>
                        <option>Qualified</option>
                        <option>Stale</option>

                    </select>

                    <button class="btn-onerieco-primary"
                        id="new-lead-btn">

                        + New Enquiry

                    </button>

                </div>

                <div id="lead-table"
                    class="lead-table-wrapper"></div>

            </div>

        </div>
    `);

    load_filters();
    load_leads();
    bind_lead_management_events();
}

// =====================
// LOAD FILTERS
// =====================
function load_filters() {

    // INDUSTRY
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Industry Type",
            fields: ["name"]
        },
        callback: r => {

            let options = `
                <option value="">
                    All Industries
                </option>
            `;

            (r.message || []).forEach(d => {

                options += `
                    <option value="${d.name}">
                        ${d.name}
                    </option>
                `;
            });

            $("#industry-filter").html(options);
        }
    });

    // REGIONAL MANAGERS
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "User",
            fields: ["name", "full_name"],
            filters: {
                enabled: 1
            }
        },
        callback: r => {

            let options = `
                <option value="">
                    All Regional Managers
                </option>
            `;

            (r.message || []).forEach(u => {

                options += `
                    <option value="${u.name}">
                        ${u.full_name || u.name}
                    </option>
                `;
            });

            $("#regional-manager-filter").html(options);
        }
    });

    // SALES PERSON
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "User",
            fields: ["name", "full_name"],
            filters: {
                enabled: 1
            }
        },
        callback: r => {

            let options = `
                <option value="">
                    All Sales Persons
                </option>
            `;

            (r.message || []).forEach(u => {

                options += `
                    <option value="${u.name}">
                        ${u.full_name || u.name}
                    </option>
                `;
            });

            $("#sales-person-filter").html(options);
        }
    });
}

// =====================
// LOAD LEADS
// =====================
function load_leads() {

    let filters = [];
    let or_filters = [];

    let search_val = $("#search-box").val();

    // STAGE
    if ($("#stage-filter").val()) {

        filters.push([
            "status",
            "=",
            $("#stage-filter").val()
        ]);
    }

    // INDUSTRY
    if ($("#industry-filter").val()) {

        filters.push([
            "industry",
            "=",
            $("#industry-filter").val()
        ]);
    }

    // REGIONAL MANAGER
    if ($("#regional-manager-filter").val()) {

        filters.push([
            "custom_regional_manager",
            "=",
            $("#regional-manager-filter").val()
        ]);
    }

    // SALES PERSON
    if ($("#sales-person-filter").val()) {

        filters.push([
            "custom_sales_person",
            "=",
            $("#sales-person-filter").val()
        ]);
    }

    // QUALIFICATION
    if ($("#qualification-filter").val()) {

        filters.push([
            "qualification_status",
            "=",
            $("#qualification-filter").val()
        ]);
    }

    // SEARCH
    if (search_val) {

        or_filters = [

            [
                "company_name",
                "like",
                `%${search_val}%`
            ],

            [
                "lead_name",
                "like",
                `%${search_val}%`
            ],

            [
                "name",
                "like",
                `%${search_val}%`
            ]
        ];
    }

    // FETCH STALE DAYS
    frappe.db.get_list("Stale Lead Day", {

        fields: ["stale_lead_days"],
        limit: 1

    }).then(res => {

        let stale_days = 7;

        if (res.length > 0) {

            stale_days =
                parseInt(res[0].stale_lead_days) || 7;
        }

        fetch_leads(stale_days);

    }).catch(() => {

        fetch_leads(7);
    });

    // FETCH LEADS
    function fetch_leads(stale_days) {

        frappe.call({

            method: "frappe.client.get_list",

            args: {

                doctype: "Lead",

                fields: [
                    "name",
                    "company_name",
                    "lead_name",
                    "status",
                    "industry",
                    "custom_regional_manager",
                    "custom_sales_person",
                    "qualification_status",
                    "creation"
                ],

                filters: filters,
                or_filters: or_filters,

                order_by: "creation desc",

                limit_page_length: 500
            },

            callback: function(r) {

                let leads = r.message || [];

                let users = [

                    ...new Set(

                        leads.flatMap(l => [

                            l.custom_regional_manager,
                            l.custom_sales_person

                        ]).filter(Boolean)
                    )
                ];

                // FETCH USER FULL NAMES
                if (users.length > 0) {

                    frappe.call({

                        method: "frappe.client.get_list",

                        args: {

                            doctype: "User",

                            fields: [
                                "name",
                                "full_name"
                            ],

                            filters: {
                                name: ["in", users]
                            }
                        },

                        callback: function(u) {

                            let user_map = {};

                            (u.message || []).forEach(x => {

                                user_map[x.name] =
                                    x.full_name;
                            });

                            render_table(
                                leads,
                                user_map,
                                stale_days
                            );
                        }
                    });

                } else {

                    render_table(
                        leads,
                        {},
                        stale_days
                    );
                }
            }
        });
    }
}

// =====================
// RENDER TABLE
// =====================
function render_table(
    leads,
    user_map,
    stale_days
) {

    let html = `

        <table class="data-table">

            <thead>

                <tr>

                    <th>Lead ID</th>
                    <th>Company</th>
                    <th>Contact</th>
                    <th>Industry</th>
                    <th>Regional Manager</th>
                    <th>Sales Person</th>
                    <th>Stage</th>
                    <th>Qualification</th>
                    <th>Created On</th>
                    <th>Age</th>
                    <th>Status</th>
                    <th>Action</th>

                </tr>

            </thead>

            <tbody>
    `;

    if (!leads.length) {

        html += `

            <tr>

                <td colspan="12"
                    style="
                        text-align:center;
                        padding:40px;
                        color:#64748b;
                    ">

                    No Leads Found

                </td>

            </tr>
        `;
    }

    leads.forEach(d => {

        let status =
            (d.status || "")
            .trim()
            .toLowerCase();

        let qualification =
            (d.qualification_status || "")
            .trim()
            .toLowerCase();

        let age = Math.floor(

            (new Date() - new Date(d.creation))
            /
            (1000 * 60 * 60 * 24)
        );

        let is_untouched =

            (!qualification ||
             qualification === "unqualified")

            &&

            (!status ||
             status === "lead" ||
             status === "open");

        let stale =
            is_untouched &&
            age >= stale_days;

        let regional_manager =
            user_map[d.custom_regional_manager]
            || d.custom_regional_manager
            || "Unassigned";

        let sales_person =
            user_map[d.custom_sales_person]
            || d.custom_sales_person
            || "Unassigned";

        html += `

            <tr>

                <td
                    onclick="frappe.set_route(
                        'Form',
                        'Lead',
                        '${d.name}'
                    )"

                    style="
                        cursor:pointer;
                        color:#2563eb;
                        font-weight:600;
                    ">

                    ${d.name}

                </td>

                <td>
                    <b>${d.company_name || ""}</b>
                </td>

                <td>
                    ${d.lead_name || ""}
                </td>

                <td>
                    ${d.industry || ""}
                </td>

                <td>
                    ${regional_manager}
                </td>

                <td>
                    ${sales_person}
                </td>

                <td>
                    ${badge(d.status)}
                </td>

                <td>
                    ${qualification_badge(
                        d.qualification_status
                    )}
                </td>

                <td>
                    ${frappe.datetime.str_to_user(
                        d.creation
                    )}
                </td>

                <td style="
                    color:${stale ? '#ef4444' : '#64748b'};
                    font-weight:${stale ? '700' : '400'};
                ">

                    ${age} days

                </td>

                <td style="
                    color:${stale ? '#ef4444' : '#16a34a'};
                    font-weight:600;
                ">

                    ${stale
                        ? 'Stale (No Action)'
                        : 'Active'
                    }

                </td>

                <td>
                    ${action_btn(d, stale)}
                </td>

            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    $("#lead-table").html(html);
}

// =====================
// BADGE
// =====================
function badge(status) {

    status = status || "Lead";

    return `
        <span style="
            padding:4px 10px;
            border-radius:20px;
            background:#eff6ff;
            color:#2563eb;
            font-size:12px;
            font-weight:600;
        ">
            ${status}
        </span>
    `;
}

// =====================
// QUALIFICATION BADGE
// =====================
function qualification_badge(status) {

    status = status || "Unqualified";

    let color = "#64748b";
    let bg = "#f1f5f9";

    if (status === "Qualified") {

        color = "#15803d";
        bg = "#dcfce7";
    }

    if (status === "In Process") {

        color = "#d97706";
        bg = "#fef3c7";
    }

    if (status === "Stale") {

        color = "#dc2626";
        bg = "#fee2e2";
    }

    return `
        <span style="
            padding:4px 10px;
            border-radius:20px;
            background:${bg};
            color:${color};
            font-size:12px;
            font-weight:600;
        ">
            ${status}
        </span>
    `;
}

// =====================
// ACTION BUTTONS
// =====================
function action_btn(d, stale) {

    // STALE
    if (stale) {

        return `
            <button class="act-btn"
                data-name="${d.name}"
                data-field="qualification_status"
                data-value="Stale">

                Escalate

            </button>
        `;
    }

    // UNQUALIFIED
    if (
        !d.qualification_status
        ||
        d.qualification_status === "Unqualified"
    ) {

        return `

            <button class="act-btn"
                data-name="${d.name}"
                data-field="qualification_status"
                data-value="In Process">

                Start

            </button>

            <button class="act-btn"
                data-name="${d.name}"
                data-field="qualification_status"
                data-value="Qualified">

                Qualify

            </button>
        `;
    }

    // IN PROCESS
    if (
        d.qualification_status === "In Process"
    ) {

        return `

            <button class="act-btn"
                data-name="${d.name}"
                data-field="qualification_status"
                data-value="Qualified">

                Qualify

            </button>

            <button class="act-btn"
                data-name="${d.name}"
                data-field="qualification_status"
                data-value="Unqualified">

                Reject

            </button>
        `;
    }

    // QUALIFIED
    if (
        d.qualification_status === "Qualified"
    ) {

        return `
            <button
                onclick="create_rfq_from_lead('${d.name}')"

                style="
                    background:#ecfeff;
                    color:#0891b2;
                    border:none;
                    padding:6px 12px;
                    border-radius:20px;
                    cursor:pointer;
                ">

                Create RFQ

            </button>
        `;
    }

    return `
        <button class="act-btn"
            data-name="${d.name}"
            data-field="status"
            data-value="Replied">

            Follow-up

        </button>
    `;
}

// =====================
// EVENTS
// =====================
function bind_lead_management_events() {

    // FILTERS
    $(document).off(
        "keyup change",
        "#search-box, #stage-filter, #industry-filter, #regional-manager-filter, #sales-person-filter, #qualification-filter"
    );

    $(document).on(
        "keyup change",
        "#search-box, #stage-filter, #industry-filter, #regional-manager-filter, #sales-person-filter, #qualification-filter",
        load_leads
    );

    // NEW LEAD
    $(document)
        .off("click", "#new-lead-btn")
        .on("click", "#new-lead-btn", function() {

            load_view("new-enquiry");
        });

    // ACTION BUTTON
    $(document)
        .off("click", ".act-btn")
        .on("click", ".act-btn", function () {

            let name = $(this).data("name");

            let field =
                $(this).data("field")
                || "status";

            let value =
                $(this).data("value")
                || "RFQ Created";

            frappe.call({

                method: "frappe.client.set_value",

                args: {

                    doctype: "Lead",

                    name: name,

                    fieldname: field,

                    value: value
                },

                callback: () => {

                    frappe.show_alert({
                        message: __("Lead Updated"),
                        indicator: "green"
                    });

                    load_leads();
                }
            });
        });
}
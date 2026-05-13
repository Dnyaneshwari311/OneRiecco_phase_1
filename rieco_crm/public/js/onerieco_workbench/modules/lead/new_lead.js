// // =====================
// // NEW LEAD VIEW
// // =====================
// function load_new_lead_content() {
//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <div><span class="page-title">New Lead</span><span class="fy-tag">FY 2026-27</span></div>
//             <div class="user-profile"><span class="avatar">U</span><span class="user-text" id="newLeadUser">User</span></div>
//         </div>
//         <div class="form-wrapper">
//             <div class="form-card">
//                 <div class="card-header"><span>Lead Information</span><span class="doc-id">Auto ID: -</span></div>
//                 <div class="form-grid">
//                     <div class="field-grp"><label>Company Name *</label><input id="field_company_name" class="custom-input"></div>
//                     <div class="field-grp"><label>First Name *</label><input id="field_first_name" class="custom-input"></div>
//                     <div class="field-grp"><label>Status *</label><select id="field_status" class="custom-input"></select></div>
//                     <div class="field-grp"><label>Contact Person *</label><input id="field_lead_name" class="custom-input"></div>
//                     <div class="field-grp"><label>Assigned To(sales person)</label><select id="field_lead_owner" class="custom-input"></select></div>
//                     <div class="field-grp"><label>Email *</label><input id="field_email_id" class="custom-input"></div>
//                     <div class="field-grp"><label>Phone *</label><input id="field_mobile_no" class="custom-input"></div>
//                     <div class="field-grp"><label>Lead Source</label><select id="field_source" class="custom-input"></select></div>
//                     <div class="field-grp"><label>Industry</label><select id="field_industry" class="custom-input"></select></div>
//                 </div>
//                 <div class="field-grp full-width"><label>Remarks</label><textarea id="field_notes" rows="4" class="custom-input"></textarea></div>
//                 <div class="form-actions">
//                     <button class="btn-onerieco-primary" id="save-btn">Save Lead</button>
//                     <button class="btn-onerieco-outline" onclick="load_view('leads')">Cancel</button>
//                 </div>
//             </div>
//         </div>
//     `);
    
//     load_new_lead_dropdowns();
//     bind_new_lead_events();
// }



// function load_new_lead_dropdowns() {
//     let status_options = ["Lead", "Open", "Replied", "Opportunity", "Quotation", "Converted"];
//     $("#field_status").html(status_options.map(s => `<option value="${s}">${s}</option>`).join(''));
    
//     frappe.call({ method: "frappe.client.get_list", args: { doctype: "Lead Source" }, callback: r => {
//         $("#field_source").html(`<option value="">Select Source</option>` + r.message.map(d => `<option value="${d.name}">${d.name}</option>`).join(''));
//     }});
//     frappe.call({ method: "frappe.client.get_list", args: { doctype: "Industry Type" }, callback: r => {
//         $("#field_industry").html(`<option value="">Select Industry</option>` + r.message.map(d => `<option value="${d.name}">${d.name}</option>`).join(''));
//     }});
//     // frappe.call({ method: "frappe.client.get_list", args: { doctype: "User", filters: { enabled: 1 } }, callback: r => {
//     //     $("#field_lead_owner").html(r.message.map(u => `<option value="${u.name}">${u.name}</option>`).join(''));
//     //     $("#field_lead_owner").val(frappe.session.user);
//     // }});
//     frappe.call({
//     method: "frappe.client.get_list",
//     args: {
//         doctype: "User",
//         filters: { enabled: 1 },
//         fields: ["name", "full_name"]   // 👈 IMPORTANT
//     },
//     callback: r => {

//         let options = r.message.map(u => {
//             let label = u.full_name || u.name; // fallback if full_name empty
//             return `<option value="${u.name}">${label}</option>`;
//         }).join('');

//         $("#field_lead_owner").html(options);

//         // set default logged in user
//         $("#field_lead_owner").val(frappe.session.user);
//     }
// });
// }

// function bind_new_lead_events() {
//     $(document).off("click", "#save-btn").on("click", "#save-btn", function() {
//         let data = {
//             doctype: "Lead",
//             company_name: $("#field_company_name").val(),
//             first_name: $("#field_first_name").val(),
//             status: $("#field_status").val(),
//             lead_name: $("#field_lead_name").val(),
//             lead_owner: $("#field_lead_owner").val(),
//             email_id: $("#field_email_id").val(),
//             mobile_no: $("#field_mobile_no").val(),
//             source: $("#field_source").val(),
//             industry: $("#field_industry").val(),
//             notes: $("#field_notes").val()
//         };
//         if (!data.company_name || !data.lead_name) return frappe.msgprint("Company and Contact are required");
        
//         frappe.call({
//             method: "frappe.client.insert",
//             args: { doc: data },
//             callback: (r) => { frappe.show_alert("Lead Created"); frappe.set_route("Form", "Lead", r.message.name); }
//         });
//     });
// }

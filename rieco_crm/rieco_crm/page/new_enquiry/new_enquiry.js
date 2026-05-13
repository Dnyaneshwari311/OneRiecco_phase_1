// // ==========================================
// // FULL PAGE CUSTOM ENQUIRY PAGE
// // WITHOUT ERPNEXT DEFAULT LAYOUT
// // ==========================================

// frappe.pages['new-enquiry'].on_page_load = function(wrapper) {

//     // ==========================================
//     // REMOVE ERP LAYOUT
//     // ==========================================

//     $(wrapper).html("");

//     let current_roles = [];

//     // ==========================================
//     // FULL PAGE HTML
//     // ==========================================

//     $(wrapper).append(`

//         <div class="full-page">

//             <!-- HEADER -->

//             <div class="top-bar">

//                 <div class="logo-section">
//                     <h1>RieTrack CRM</h1>
//                     <p>Create New Enquiry</p>
//                 </div>

//                 <div class="user-section">

//                     <div class="user-avatar">
//                         ${frappe.session.user[0].toUpperCase()}
//                     </div>

//                     <div class="user-name">
//                         ${frappe.session.user}
//                     </div>

//                 </div>

//             </div>

//             <!-- FORM CARD -->

//             <div class="main-card">

//                 <div class="card-header">
//                     Enquiry Information
//                 </div>

//                 <div class="card-body">

//                     <div class="form-grid">

//                         <!-- Customer Name -->

//                         <div class="field-box">

//                             <label>Customer Name *</label>

//                             <input type="text"
//                                    id="lead_name"
//                                    placeholder="Enter customer name">

//                         </div>

//                         <!-- Company -->

//                         <div class="field-box">

//                             <label>Company Name *</label>

//                             <input type="text"
//                                    id="company_name"
//                                    placeholder="Enter company name">

//                         </div>

//                         <!-- Mobile -->

//                         <div class="field-box">

//                             <label>Contact Number *</label>

//                             <input type="text"
//                                    id="mobile_no"
//                                    placeholder="Enter mobile number">

//                         </div>

//                         <!-- Email -->

//                         <div class="field-box">

//                             <label>Email ID *</label>

//                             <input type="email"
//                                    id="email_id"
//                                    placeholder="Enter email">

//                         </div>

//                         <!-- Lead Type -->

//                         <div class="field-box">

//                             <label>Lead Type *</label>

//                             <select id="custom_lead_type">

//                                 <option value="">
//                                     Select Lead Type
//                                 </option>

//                                 <option value="Marketing Generated Lead">
//                                     Marketing Generated Lead
//                                 </option>

//                                 <option value="Sales Generated Lead">
//                                     Sales Generated Lead
//                                 </option>

//                             </select>

//                         </div>

//                         <!-- Territory -->

//                         <div class="field-box">

//                             <label>Territory *</label>

//                             <select id="territory">

//                                 <option value="">
//                                     Loading Territory...
//                                 </option>

//                             </select>

//                         </div>

//                         <!-- Lead Source -->

//                         <div class="field-box">

//                             <label>Lead Source *</label>

//                             <select id="source">

//                                 <option value="">
//                                     Loading Source...
//                                 </option>

//                             </select>

//                         </div>

//                         <!-- Sales Person -->

//                         <div class="field-box">

//                             <label>Assigned Sales Person</label>

//                             <select id="lead_owner">

//                                 <option value="">
//                                     Loading Sales Person...
//                                 </option>

//                             </select>

//                         </div>

//                         <!-- Regional Manager -->

//                         <div class="field-box">

//                             <label>Regional Manager</label>

//                             <input type="text"
//                                    id="custom_regional_manager"
//                                    readonly>

//                         </div>

//                         <!-- Status -->

//                         <div class="field-box">

//                             <label>Status</label>

//                             <input type="text"
//                                    id="status"
//                                    value="Lead"
//                                    readonly>

//                         </div>

//                         <!-- Requirement -->

//                         <div class="field-box full-width">

//                             <label>
//                                 Product / Requirement *
//                             </label>

//                             <textarea id="notes"
//                                       rows="6"
//                                       placeholder="Enter product requirement"></textarea>

//                         </div>

//                     </div>

//                     <!-- BUTTONS -->

//                     <div class="button-area">

//                         <button class="save-btn"
//                                 id="save_btn">

//                             Save Enquiry

//                         </button>

//                         <button class="reset-btn"
//                                 id="reset_btn">

//                             Reset

//                         </button>

//                     </div>

//                 </div>

//             </div>

//         </div>

//     `);

//     // ==========================================
//     // GET USER ROLES
//     // ==========================================

//     frappe.call({

//         method: "frappe.core.doctype.user.user.get_roles",

//         args: {
//             uid: frappe.session.user
//         },

//         callback: function(r){

//             current_roles = r.message || [];

//             apply_role_rules();

//         }

//     });

//     // ==========================================
//     // ROLE RULES
//     // ==========================================

//     function apply_role_rules() {

//         // ADMIN

//         if (
//             frappe.session.user === "Administrator" ||
//             current_roles.includes("System Manager")
//         ) {

//             enable_field("#custom_lead_type");
//             enable_field("#territory");

//             return;
//         }

//         // REGIONAL / MARKETING

//         if (
//             current_roles.includes("Regional Manager") ||
//             current_roles.includes("Marketing Manager")
//         ) {

//             $("#custom_lead_type")
//                 .val("Marketing Generated Lead");

//             disable_field("#custom_lead_type");

//         }

//         // SALES

//         if (
//             current_roles.includes("Sales Person") ||
//             current_roles.includes("Sales Engineer")
//         ) {

//             $("#custom_lead_type")
//                 .val("Sales Generated Lead");

//             disable_field("#custom_lead_type");

//         }

//     }

//     // ==========================================
//     // ENABLE FIELD
//     // ==========================================

//     function enable_field(field){

//         $(field).prop("disabled", false);

//     }

//     // ==========================================
//     // DISABLE FIELD
//     // ==========================================

//     function disable_field(field){

//         $(field).prop("disabled", true);

//     }

//     // ==========================================
//     // LOAD TERRITORY
//     // ==========================================

//     frappe.call({

//         method: "frappe.client.get_list",

//         args: {

//             doctype: "Territory",

//             fields: ["name"],

//             limit_page_length: 500
//         },

//         callback: function(r){

//             let html = `
//                 <option value="">
//                     Select Territory
//                 </option>
//             `;

//             (r.message || []).forEach(row => {

//                 html += `
//                     <option value="${row.name}">
//                         ${row.name}
//                     </option>
//                 `;

//             });

//             $("#territory").html(html);

//         }

//     });

//     // ==========================================
//     // LOAD LEAD SOURCE
//     // ==========================================

//     frappe.call({

//         method: "frappe.client.get_list",

//         args: {

//             doctype: "Lead Source",

//             fields: ["name"],

//             limit_page_length: 500
//         },

//         callback: function(r){

//             let html = `
//                 <option value="">
//                     Select Source
//                 </option>
//             `;

//             (r.message || []).forEach(row => {

//                 html += `
//                     <option value="${row.name}">
//                         ${row.name}
//                     </option>
//                 `;

//             });

//             $("#source").html(html);

//         }

//     });

//     // ==========================================
//     // LOAD SALES USERS
//     // ==========================================

//     frappe.call({

//         method: "rieco_crm.api.lead.get_sales_users",

//         callback: function(r){

//             let html = `
//                 <option value="">
//                     Select Sales Person
//                 </option>
//             `;

//             (r.message || []).forEach(user => {

//                 html += `
//                     <option value="${user.name}">
//                         ${user.full_name}
//                     </option>
//                 `;

//             });

//             $("#lead_owner").html(html);

//         }

//     });

//     // ==========================================
//     // FETCH REGIONAL MANAGER
//     // ==========================================

//     $(document).off("change", "#territory");

//     $(document).on("change", "#territory", function(){

//         let territory = $(this).val();

//         $("#custom_regional_manager").val("");

//         if(!territory){
//             return;
//         }

//         frappe.call({

//             method: "rieco_crm.api.lead.get_regional_manager",

//             args: {
//                 territory: territory
//             },

//             callback: function(r){

//                 if(r.message){

//                     $("#custom_regional_manager")
//                         .val(r.message);

//                 }

//             }

//         });

//     });

//     // ==========================================
//     // SAVE LEAD
//     // ==========================================

//     $("#save_btn").off("click").on("click", function(e){

//         e.preventDefault();
//         e.stopPropagation();

//         console.log("SAVE BUTTON CLICKED");

//         let doc = {

//             doctype: "Lead",

//             lead_name:
//                 $.trim($("#lead_name").val()),

//             company_name:
//                 $.trim($("#company_name").val()),

//             mobile_no:
//                 $.trim($("#mobile_no").val()),

//             email_id:
//                 $.trim($("#email_id").val()),

//             custom_lead_type:
//                 $("#custom_lead_type").val(),

//             territory:
//                 $("#territory").val(),

//             source:
//                 $("#source").val(),

//             lead_owner:
//                 $("#lead_owner").val(),

//             custom_regional_manager:
//                 $("#custom_regional_manager").val(),

//             custom_requirement:
//                 $.trim($("#notes").val()),

//             status: "Lead"
//         };

//         console.log("DOC => ", doc);

//         // VALIDATION

//         if (!doc.lead_name) {
//             frappe.msgprint("Customer Name is mandatory");
//             return;
//         }

//         if (!doc.company_name) {
//             frappe.msgprint("Company Name is mandatory");
//             return;
//         }

//         if (!doc.mobile_no) {
//             frappe.msgprint("Contact Number is mandatory");
//             return;
//         }

//         if (!/^[0-9]{10}$/.test(doc.mobile_no)) {
//             frappe.msgprint("Contact Number must be exactly 10 digits");
//             return;
//         }

//         if (!doc.email_id) {
//             frappe.msgprint("Email ID is mandatory");
//             return;
//         }

//         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doc.email_id)) {
//             frappe.msgprint("Invalid Email ID");
//             return;
//         }

//         if (!doc.custom_lead_type) {
//             frappe.msgprint("Lead Type is mandatory");
//             return;
//         }

//         if (!doc.territory) {
//             frappe.msgprint("Territory is mandatory");
//             return;
//         }

//         if (!doc.source) {
//             frappe.msgprint("Lead Source is mandatory");
//             return;
//         }

//         if (!doc.custom_requirement) {
//             frappe.msgprint("Requirement is mandatory");
//             return;
//         }

//         // BUTTON LOADING

//         $("#save_btn")
//             .prop("disabled", true)
//             .html("Saving...");

//         // CREATE LEAD

//         frappe.call({

//             method: "frappe.client.insert",

//             args: {
//                 doc: doc
//             },

//             freeze: true,
//             freeze_message: "Creating Enquiry...",

//             callback: function(r){

//                 console.log("SUCCESS => ", r);

//                 $("#save_btn")
//                     .prop("disabled", false)
//                     .html("Save Enquiry");

//                 if(r.message){

//                     frappe.msgprint({

//                         title: "Success",

//                         message: "Enquiry Created Successfully",

//                         indicator: "green"

//                     });

//                     frappe.set_route(
//                         "Form",
//                         "Lead",
//                         r.message.name
//                     );

//                 }

//             },

//             error: function(err){

//                 console.error("INSERT ERROR => ", err);

//                 $("#save_btn")
//                     .prop("disabled", false)
//                     .html("Save Enquiry");

//                 frappe.msgprint({

//                     title: "Server Error",

//                     indicator: "red",

//                     message:
//                         err?.responseJSON?._server_messages ||
//                         err?.responseJSON?.exception ||
//                         "Failed to create Lead"

//                 });

//             }

//         });

//     });

//     // ==========================================
//     // RESET BUTTON
//     // ==========================================

//     $("#reset_btn").off("click").on("click", function(){

//         $("#lead_name").val("");

//         $("#company_name").val("");

//         $("#mobile_no").val("");

//         $("#email_id").val("");

//         $("#custom_lead_type").val("");

//         $("#territory").val("");

//         $("#source").val("");

//         $("#lead_owner").val("");

//         $("#custom_regional_manager").val("");

//         $("#notes").val("");

//         apply_role_rules();

//     });

// };


// // ==========================================
// // CUSTOM CSS
// // ==========================================

// const style = document.createElement("style");

// style.innerHTML = `

// body{
//     background:#eef2f7;
// }

// .full-page{
//     padding:30px;
//     min-height:100vh;
// }

// .top-bar{
//     background:#1f3c88;
//     color:white;
//     padding:20px 30px;
//     border-radius:14px;
//     display:flex;
//     justify-content:space-between;
//     align-items:center;
//     margin-bottom:25px;
// }

// .logo-section h1{
//     margin:0;
//     font-size:28px;
// }

// .logo-section p{
//     margin-top:5px;
//     opacity:0.8;
// }

// .user-section{
//     display:flex;
//     align-items:center;
//     gap:12px;
// }

// .user-avatar{
//     width:45px;
//     height:45px;
//     border-radius:50%;
//     background:white;
//     color:#1f3c88;
//     display:flex;
//     align-items:center;
//     justify-content:center;
//     font-weight:bold;
// }

// .main-card{
//     background:white;
//     border-radius:16px;
//     overflow:hidden;
//     box-shadow:0 4px 16px rgba(0,0,0,0.08);
// }

// .card-header{
//     background:#f7f9fc;
//     padding:20px 25px;
//     font-size:20px;
//     font-weight:600;
//     border-bottom:1px solid #e5e7eb;
// }

// .card-body{
//     padding:30px;
// }

// .form-grid{
//     display:grid;
//     grid-template-columns:repeat(2,1fr);
//     gap:22px;
// }

// .field-box{
//     display:flex;
//     flex-direction:column;
// }

// .field-box label{
//     margin-bottom:8px;
//     font-weight:600;
//     color:#374151;
// }

// .field-box input,
// .field-box select,
// .field-box textarea{
//     padding:12px;
//     border:1px solid #d1d5db;
//     border-radius:10px;
//     font-size:14px;
//     outline:none;
//     transition:0.3s;
// }

// .field-box input:focus,
// .field-box select:focus,
// .field-box textarea:focus{
//     border-color:#1f3c88;
//     box-shadow:0 0 0 3px rgba(31,60,136,0.15);
// }

// .full-width{
//     grid-column:1 / -1;
// }

// .button-area{
//     margin-top:30px;
//     display:flex;
//     gap:15px;
// }

// .save-btn{
//     background:#1f3c88;
//     color:white;
//     border:none;
//     padding:12px 24px;
//     border-radius:10px;
//     font-size:15px;
//     cursor:pointer;
// }

// .reset-btn{
//     background:#e5e7eb;
//     border:none;
//     padding:12px 24px;
//     border-radius:10px;
//     font-size:15px;
//     cursor:pointer;
// }

// @media(max-width:768px){

//     .form-grid{
//         grid-template-columns:1fr;
//     }

//     .top-bar{
//         flex-direction:column;
//         gap:15px;
//         align-items:flex-start;
//     }

// }

// `;

// document.head.appendChild(style);


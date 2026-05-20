// frappe.pages['rieco-dashboard'].on_page_load = function (wrapper) {

//     let page = frappe.ui.make_app_page({
//         parent: wrapper,
//         title: '',
//         single_column: true
//     });

//     // 1. FORCE HIDE ALL ERP ELEMENTS
//     $("body").addClass("no-navbar");
//     $(".navbar, .page-head, .header-main, .sidebar-left").hide();
    
//     // 2. STRIP ERP WRAPPER PADDING
//     $(wrapper).find(".layout-main-section").css("padding", "0");
//     $(wrapper).find(".page-container").css("margin", "0").css("max-width", "100%").css("padding", "0");

//     // 3. MAIN HTML STRUCTURE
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
//                     <div class="nav-item" data-view="dashboard">
//                         <i class="fa fa-th-large"></i> Dashboard
//                     </div>
//                     <div class="nav-item" data-view="leads">
//                         <i class="fa fa-users"></i> Enquiry Management
//                         <span class="badge-count lead-count">0</span>
//                     </div>
//                     <div class="nav-item" data-view="new-enquiry">
//     <i class="fa fa-plus-square"></i> New Enquiry
// </div>
                   

//                     <div class="nav-label">RFQ MANAGEMENT</div>
//                     <div class="nav-item" data-view="rfq"><i class="fa fa-file-text-o"></i> RFQ Register 
//                     <span class="badge-count rfq-count">0</span></div>
//                     <div class="nav-item" data-view="new-rfq"><i class="fa fa-plus-circle"></i> New RFQ</div>
//                     <div class="nav-item" data-view="rfq-detail">
//                             <i class="fa fa-list"></i> RFQ Detail View
//                         </div>

//                     <div class="nav-label">OFFER MANAGEMENT</div>
//                     <div class="nav-item" data-view="offers">
//                         <i class="fa fa-file-text-o"></i> Offers / Quotations
//                         <span class="badge-count quote-count">0</span>
//                     </div>
//                     <div class="nav-item" data-view="offer-form">
//                         <i class="fa fa-plus-circle"></i> Create Offer
//                     </div>
//                     <div class="nav-item" data-view="workflows">
//                         <i class="fa fa-file-text-o"></i> Offer Workflows
//                     </div>
//                 </div>
                
                  

//                     <div class="nav-label">ORDER BOOKING</div>

//                 <div class="nav-item" data-view="orders">
//                     <i class="fa fa-file-text-o"></i> Order Register 
//                     <span class="badge-count order-count">0</span>
//                 </div>

//                 <div class="nav-item" data-view="orders-form">
//                     <i class="fa fa-plus-circle"></i> New Order Booking
//                 </div>

               


//                 <div class="nav-label">ANALYTICS</div>

//                 <div class="nav-item" data-view="funnel">
//                     <i class="fa fa-bar-chart"></i> Funnel & Reports
//                 </div>

//                 <div class="nav-label">USER CREATION</div>
//                 <div class="nav-item" data-view="user-creation">
//                     <i class="fa fa-user-plus"></i> Create User
                    
//                 </div>
//                 <div class="nav-item" data-view="user-list">
//     <i class="fa fa-users"></i> User List
    
// </div>

//                 <div style="margin-top:auto; padding:20px; border-top: 1px solid #334155;">
//                      <div class="user-profile" style="color: white; margin-bottom: 15px;">
//                         <span class="avatar" id="sideAvatar">U</span>
//                         <span class="user-text" id="sideUser">User</span>
//                     </div>
//                     <button class="btn-onerieco-ghost" onclick="window.history.back()" style="color:#94a3b8; font-size:12px; width:100%; text-align:left; padding:0;">
//                         <i class="fa fa-arrow-left"></i> Exit Workbench
//                     </button>
//                 </div>
//             </div>

//             <div class="onerieco-main" id="dynamic-content"></div>
//         </div>
//     `);

//     add_custom_css();
//     load_view('dashboard');
//     bind_sidebar_navigation();
//     load_counts();
//     load_user();
// };


// // =====================
// // NAVIGATION
// // =====================
// function bind_sidebar_navigation() {
//     $(document).off("click", ".nav-item").on("click", ".nav-item", function() {
//         let view = $(this).data("view");
//         if (view) load_view(view);
//     });
// }

// function load_view(view) {
//     $(".nav-item").removeClass("active");
//     $(`.nav-item[data-view="${view}"]`).addClass("active");
    
//     if (view === "dashboard") load_dashboard_content();
//     else if (view === "leads") load_lead_management_content();
//     else if (view === "new-lead") load_new_lead_content();
//     else if (view === "new-enquiry") load_new_enquiry_page()
//     else if (view === "offers") load_offers_content();
//     else if (view === "workflows") load_workflow_page();
//       // NEW
//     else if (view === "rfq") load_rfq_list();
//     else if (view === "new-rfq") load_new_rfq();
//     else if (view === "rfq-detail") {

//     if (!window.current_rfq) {

//         $("#dynamic-content").html(`
//             <div style="padding:20px;">
//                 <h4>Select an RFQ to view details</h4>
//                 <p>Go to RFQ Register and click on any RFQ.</p>
//             </div>
//         `);

//         return;
//     }

//     load_rfq_detail_view(window.current_rfq);
// }
//     // else if (view === "orders") load_order_list();
//     else if (view === "orders") load_order_register_page();
//     else if (view === "orders-form") load_new_order_booking();
//     else if (view === "funnel") load_funnel_page();
//     else if (view === "offer-form") load_offer_form();
//    // USER CREATION
//     else if (view === "user-creation") {
//         load_user_creation_page();
//     }
//     else if (view === "user-list") {
//     load_user_list_page();
// }
//     ;
// }



frappe.pages['rieco-dashboard'].on_page_load = function (wrapper) {

    let page = frappe.ui.make_app_page({
        parent: wrapper,
        title: '',
        single_column: true
    });

    // 1. FORCE HIDE ALL ERP ELEMENTS
    $("body").addClass("no-navbar");
    $(".navbar, .page-head, .header-main, .sidebar-left").hide();
    
    // 2. STRIP ERP WRAPPER PADDING
    $(wrapper).find(".layout-main-section").css("padding", "0");
    $(wrapper).find(".page-container").css("margin", "0").css("max-width", "100%").css("padding", "0");

    // 3. MAIN HTML STRUCTURE (FIXED CLOSED TAGS & CONTAINERS)
    $(wrapper).find(".layout-main-section").html(`
        <div class="onerieco-container">
            <div class="onerieco-sidebar">
                <div class="brand-area">
                    <div class="brand-name">OneRIECO</div>
                    <div class="brand-sub">Business Workbench</div>
                    <div class="brand-phase">PHASE 1 DEMO</div>
                </div>

                <div class="sidebar-nav">
                    <div class="nav-label">SALES CRM</div>
                    <div class="nav-item" data-view="dashboard">
                        <i class="fa fa-th-large"></i> Dashboard
                    </div>
                    <div class="nav-item" data-view="leads">
                        <i class="fa fa-users"></i> Enquiry Management
                        <span class="badge-count lead-count">0</span>
                    </div>
                    <div class="nav-item" data-view="new-enquiry">
                        <i class="fa fa-plus-square"></i> New Enquiry
                    </div>
                   
                    <div class="nav-label">RFQ MANAGEMENT</div>
                    <div class="nav-item" data-view="rfq"><i class="fa fa-file-text-o"></i> RFQ Register <span class="badge-count rfq-count">0</span></div>
                    <div class="nav-item" data-view="new-rfq"><i class="fa fa-plus-circle"></i> New RFQ</div>
                    <div class="nav-item" data-view="rfq-detail"><i class="fa fa-list"></i> RFQ Detail View</div>

                    <div class="nav-label">OFFER MANAGEMENT</div>
                    <div class="nav-item" data-view="offers">
                        <i class="fa fa-file-text-o"></i> Offers / Quotations
                        <span class="badge-count quote-count">0</span>
                    </div>
                    <div class="nav-item" data-view="offer-form">
                        <i class="fa fa-plus-circle"></i> Create Offer
                    </div>
                    <div class="nav-item" data-view="workflows">
                        <i class="fa fa-file-text-o"></i> Offer Workflows
                    </div>

                    <div class="nav-label">ORDER BOOKING</div>
                    <div class="nav-item" data-view="orders">
                        <i class="fa fa-file-text-o"></i> Order Register 
                        <span class="badge-count order-count">0</span>
                    </div>
                    <div class="nav-item" data-view="orders-form">
                        <i class="fa fa-plus-circle"></i> New Order Booking
                    </div>

                    <div class="nav-label">ANALYTICS</div>
                    <div class="nav-item" data-view="funnel">
                        <i class="fa fa-bar-chart"></i> Funnel & Reports
                    </div>

                    <div class="nav-label">USER CREATION</div>
                    <div class="nav-item" data-view="user-creation">
                        <i class="fa fa-user-plus"></i> Create User
                    </div>
                    <div class="nav-item" data-view="user-list">
                        <i class="fa fa-users"></i> User List
                    </div>
                </div>
                
                <div style="margin-top:auto; padding:20px; border-top: 1px solid #334155;">
                     <div class="user-profile" style="color: white; margin-bottom: 15px;">
                        <span class="avatar" id="sideAvatar">U</span>
                        <span class="user-text" id="sideUser">User</span>
                    </div>
                    <button class="btn-onerieco-ghost" onclick="window.history.back()" style="color:#94a3b8; font-size:12px; width:100%; text-align:left; padding:0;">
                        <i class="fa fa-arrow-left"></i> Exit Workbench
                    </button>
                </div>
            </div>

            <div class="onerieco-main">
                <div class="top-right-header">
                    <div class="top-user-dropdown">
                        <div class="top-user-btn" id="topUserBtn">
                            <i class="fa fa-user-circle"></i>
                            <span id="topUserName">User</span>
                            <i class="fa fa-angle-down"></i>
                        </div>

                        <div class="top-user-menu" id="topUserMenu" style="display: none; position: absolute; right: 0; background: white; border: 1px solid #ccc; z-index: 999; min-width: 160px; box-shadow: 0px 4px 6px rgba(0,0,0,0.1);">
                            <div class="top-user-info" style="padding: 10px; color: #333;">
                                Logged in as <br>
                                <strong id="topUserEmail"></strong>
                            </div>
                            <div class="menu-divider" style="border-top: 1px solid #eee;"></div>
                            <div class="top-menu-item" id="logoutBtn" style="padding: 10px; cursor: pointer; color: red;">
                                <i class="fa fa-sign-out"></i> Logout
                            </div>
                        </div>
                    </div>
                </div>

                <div id="dynamic-content"></div>
            </div>
        </div>
    `);

    add_custom_css();
    load_view('dashboard');
    bind_sidebar_navigation();
    load_counts();
    load_user();
    
    // **CRITICAL FIX**: Call the user menu dropdown setup function here
    setup_user_menu(); 
};

// =====================
// NAVIGATION
// =====================
function bind_sidebar_navigation() {
    $(document).off("click", ".nav-item").on("click", ".nav-item", function() {
        let view = $(this).data("view");
        if (view) load_view(view);
    });
}

function load_view(view) {
    $(".nav-item").removeClass("active");
    $(`.nav-item[data-view="${view}"]`).addClass("active");
    
    if (view === "dashboard") load_dashboard_content();
    else if (view === "leads") load_lead_management_content();
    else if (view === "new-lead") load_new_lead_content();
    else if (view === "new-enquiry") load_new_enquiry_page();
    else if (view === "offers") load_offers_content();
    else if (view === "workflows") load_workflow_page();
    else if (view === "rfq") load_rfq_list();
    else if (view === "new-rfq") load_new_rfq();
    else if (view === "rfq-detail") {
        if (!window.current_rfq) {
            $("#dynamic-content").html(`
                <div style="padding:20px;">
                    <h4>Select an RFQ to view details</h4>
                    <p>Go to RFQ Register and click on any RFQ.</p>
                </div>
            `);
            return;
        }
        load_rfq_detail_view(window.current_rfq);
    }
    else if (view === "orders") load_order_register_page();
    else if (view === "orders-form") load_new_order_booking();
    else if (view === "funnel") load_funnel_page();
    else if (view === "offer-form") load_offer_form();
    // USER CREATION
    else if (view === "user-creation") {
        load_user_creation_page();
    }
    else if (view === "user-list") {
    load_user_list_page();
}
    ;
}

// =====================================================
// USER MENU (FIXED WITH EXPLICIT EVENT SEPARATION)
// =====================================================
function setup_user_menu() {
    let user = frappe.session.user_fullname || frappe.session.user;
    $("#topUserName").text(user);
    $("#topUserEmail").text(frappe.session.user);

    // TOGGLE DROPDOWN
    $(document).off("click", "#topUserBtn").on("click", "#topUserBtn", function (e) {
        e.stopPropagation();
        $("#topUserMenu").toggle();
    });

    // CLOSE MENU IF CLICKED OUTSIDE
    $(document).on("click", function () {
        $("#topUserMenu").hide();
    });

    // LOGOUT TRIGGER
    // ALTERNATIVE PROGRAMMATIC METHOD
    $(document).off("click", "#logoutBtn").on("click", "#logoutBtn", function (e) {
        e.stopPropagation();
        
        frappe.confirm(
            "Are you sure you want to logout?",
            function () {
                frappe.call({
                    method: "logout",
                    callback: function(r) {
                        // Force replace the current browser window history state 
                        // so the user cannot press "Back" to see the logout page
                        window.location.replace("http://localhost:8000");
                    }
                });
            }
        );
    });
}
// =====================================================
// LOAD USER
// =====================================================
function load_user() {
    let full_name = frappe.session.user_fullname || frappe.session.user;
    let first_letter = full_name.charAt(0).toUpperCase();

    $("#sideUser").text(full_name);
    $("#sideAvatar").text(first_letter);
}














// /* ================= RFQ ================= */
// // ✅ GLOBAL FUNCTION (put at top of JS file)
// window.open_rfq_detail = function(rfq_name) {

//     console.log("OPEN RFQ RAW:", rfq_name);

//     load_rfq_detail_view(rfq_name);
// };
// window.create_rfq_from_lead = function(lead_name) {

//     // store selected lead globally
//     window.selected_lead_for_rfq = lead_name;

//     // open your custom RFQ page (NOT frappe form)
//     load_view("new-rfq");
// };

// function load_rfq_list() {

//     $("#dynamic-content").html(`

//         <!-- HEADER -->
//         <div class="top-header">
//             <div>
//                 <span class="page-title">RFQ Register</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>
//         </div>

//         <!-- SUMMARY CARDS -->
//         <div class="form-wrapper" style="padding-bottom:0;">
//             <div class="stats-grid">

//                 <div class="stat-card">
//                     <div>Open RFQs</div>
//                     <div class="stat-value" id="rfq-open">0</div>
//                     <div style="color:#ef4444;font-size:12px;">Deadline Near</div>
//                 </div>

//                 <div class="stat-card">
//                     <div>Awaiting Decision</div>
//                     <div class="stat-value" id="rfq-await">0</div>
//                     <div style="font-size:12px;">Feasibility Done</div>
//                 </div>

//                 <div class="stat-card">
//                     <div>Converted to Offers</div>
//                     <div class="stat-value" id="rfq-converted">0</div>
//                     <div style="font-size:12px;color:#16a34a;">This Quarter</div>
//                 </div>

//             </div>
//         </div>

//         <!-- ALERT -->
//         <div style="margin:15px 30px; background:#fef3c7; padding:10px; border-radius:6px; font-size:13px;">
//             ⚠ RFQs with deadlines approaching soon. Take action.
//         </div>

//         <!-- TABS -->
//         <div style="padding:0 30px;">
//             <div class="tabs">
//                 <span class="tab active" data-status="">All RFQs</span>
//                 <span class="tab" data-status="Open">Open</span>
//                 <span class="tab" data-status="Under Review">Under Review</span>
//                 <span class="tab" data-status="Accepted">Accepted</span>
//                 <span class="tab" data-status="No-Bid">No-Bid</span>
//             </div>
//         </div>

//         <!-- FILTER BAR -->
//         <div style="display:flex; gap:10px; padding:15px 30px;">
//             <button class="btn-onerieco-primary" id="new-rfq-btn">+ New RFQ</button>

//             <div style="display:flex; gap:10px; padding:15px; flex-wrap:wrap;">
                    
//                     <input id="rfq-search" placeholder="Search RFQ, Customer..." class="custom-input" style="width:220px">

//                     <select id="rfq-industry-filter" class="custom-input" style="width:180px">
//                         <option value="">All Industries</option>
//                     </select>

//                     <select id="rfq-status-filter" class="custom-input" style="width:160px">
//                         <option value="">All Status</option>
//                         <option>Open</option>
//                         <option>Under Review</option>
                    
//                         <option>Accepted</option>
//                         <option>No-Bid</option>
//                     </select>
//                     </div>
//         </div>

//         <!-- TABLE -->
//         <div style="padding:0 30px;">
//             <div id="rfq-table"></div>
//         </div>
//     `);



//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Customer RFQ",   // ✅ YOUR CUSTOM DOCTYPE
//             fields: [
//                 "name",
//                 "lead",
//                 "customer_name",
//                 "rfq_reference",
//                 "rfq_type",
//                 "received_date",
//                 "submission_deadline",
//                 "product",
//                 "estimated_value",
//                 "scope",
//                 "status",
//                 "rfq_document_attachment"
//             ],
//             order_by: "creation desc"
//         },
//         callback: function(r) {

//             let data = r.message || [];

//             if (!data.length) {
//                 $("#rfq-table").html(`<div style="padding:20px;">No RFQs Found</div>`);
//                 return;
//             }

//             let html = `
//             <table class="data-table">
//                 <thead>
//                     <tr>
//                         <th>RFQ ID</th>
//                         <th>Lead</th>
//                         <th>Customer</th>
//                         <th>Reference</th>
//                         <th>Type</th>
//                         <th>Received</th>
//                         <th>Deadline</th>
//                         <th>Product</th>
//                         <th>Value</th>
//                         <th>Scope</th>
//                         <th>Status</th>
//                         <th>Attachment</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//             `;

//             data.forEach(d => {

//                 html += `
//                 <tr>
// <td style="color:#2563eb; cursor:pointer"
//   onclick="open_rfq_detail('${d.name}'); load_view('rfq-detail');">
//     ${d.name}
// </td>

//                     <td>${d.lead || '-'}</td>

//                     <td><b>${d.customer_name || '-'}</b></td>

//                     <td>${d.rfq_reference || '-'}</td>

//                     <td>${d.rfq_type || '-'}</td>

//                     <td>${d.received_date || '-'}</td>

//                     <td style="color:${is_deadline_close(d.submission_deadline) ? '#ef4444' : '#64748b'}; font-weight:${is_deadline_close(d.submission_deadline) ? '700' : '400'}">
//                         ${d.submission_deadline || '-'}
//                     </td>

//                     <td>${d.product || '-'}</td>

//                     <td>₹${d.estimated_value || 0}</td>
//                     <td>${d.scope || '-'}</td>
//                     <td>
//                         <span class="badge-status">
//                             ${d.status || 'Open'}
//                         </span>
//                     </td>
                                        
//                     <td>
//                         ${d.rfq_document_attachment 
//                             ? `<a href="${d.rfq_document_attachment}" target="_blank">📎 View</a>` 
//                             : '-'}
//                     </td>
                    
//                      <td>
//             ${get_rfq_action(d)}  
//         </td>
                    

//                 </tr>
//                 `;
//             });

//             html += `</tbody></table>`;

//             $("#rfq-table").html(html);
//         }
//     });

//     load_rfq_filters();
//     bind_rfq_filter_events();
//     load_rfq_data();
//     bind_rfq_actions();
//     load_rfq_summary_counts();
   
// }

// function load_rfq_summary_counts() {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Customer RFQ",
//             fields: ["name", "status"]
//         },
//         callback: function (r) {

//             let data = r.message || [];

//             let open = 0;
//             let awaiting = 0;
//             let converted = 0;

//             data.forEach(d => {

//                 let status = d.status || "Open";

//                 // 🔵 Open RFQs
//                 if (status === "Open") {
//                     open++;
//                 }

//                 // 🟡 Awaiting Decision
//                 else if (status === "Under Review" || status === "Submitted") {
//                     awaiting++;
//                 }

//                 // 🟢 Converted to Offers
//                 else if (status === "Accepted") {
//                     converted++;
//                 }
//             });

//             $("#rfq-open").text(open);
//             $("#rfq-await").text(awaiting);
//             $("#rfq-converted").text(converted);
//         }
//     });
// }

// function get_rfq_action(d) {

//     let status = d.status || "Open";

//     // 🔵 OPEN
//     if (status === "Open") {
//         return `
//             <button class="act-btn open-rfq" data-name="${d.name}">
//                 Open
//             </button>
//         `;
//     }

//     // 🟡 UNDER REVIEW
//     if (status === "Under Review") {
//         return `
//             <button class="act-btn open-rfq" data-name="${d.name}">
//                 View
//             </button>
//         `;
//     }

//     // 🟢 ACCEPTED
//     if (status === "Accepted") {
//     return `
//         <button 
//             class="act-btn view-offer" 
//             data-lead="${d.lead}"
//             data-product="${d.product}"
//             data-estimated="${d.estimated_value}"
//             >   <!-- ✅ ADD HERE -->
        
        
//             View Offer
//         </button>
//     `;
// }
//     // 🔴 NO BID
//     if (status === "No-Bid") {
//         return `
//             <button class="act-btn analysis-rfq" data-name="${d.name}">
//                 Analysis
//             </button>
//         `;
//     }

//     return "-";
// }
// function bind_rfq_actions() {

//     $(document).off("click", ".open-rfq").on("click", ".open-rfq", function () {
//         let name = $(this).data("name");
//         frappe.set_route("Form", "Customer RFQ", name);
//     });

// //     $(document).off("click", ".view-offer").on("click", ".view-offer", function () {

// //     let lead = $(this).data("lead");

// //     localStorage.setItem("selected_lead_for_offer", lead);

// //     load_view("offer-form");
// // });

//   $(document).off("click", ".view-offer").on("click", ".view-offer", function () {

//     let lead = $(this).data("lead");
//     let product = $(this).data("product");
//     let estimated_value = $(this).data("estimated");   // ✅ IMPORTANT

//     // let customer_name = $(this).data("customer");
//     console.log("📤 FROM RFQ:", { lead, product, estimated_value });
//       // ✅ IMPORTANT

//     localStorage.setItem("selected_lead_for_offer", lead);
//     localStorage.setItem("selected_product_for_offer", product);
//     localStorage.setItem("selected_estimated_value", estimated_value);

//     // localStorage.setItem("selected_customer_for_offer", customer_name);

//     load_view("offer-form");
// });



//     $(document).off("click", ".analysis-rfq").on("click", ".analysis-rfq", function () {
//         let name = $(this).data("name");

//         load_rfq_analysis(name);
//     });
// }


// function is_deadline_close(date) {

//     if (!date) return false;

//     let today = new Date();
//     let deadline = new Date(date);

//     let diff = (deadline - today) / (1000 * 60 * 60 * 24);

//     return diff <= 2; // 🔥 within 48 hours
// }

// $(document).off("change", "#rfq-lead").on("change", "#rfq-lead", function () {

//     let selected = $(this).find("option:selected");
//     let customer = selected.data("cust");

//     $("#rfq-cust").val(customer || "");
// });


// function load_new_rfq() {

//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <span class="page-title">Register New RFQ</span>
//         </div>

//         <div class="form-wrapper">
//             <div class="form-card">

//                 <div class="card-header">
//                     <div class="card-title">Register New RFQ</div>
//                 </div>

//                 <div class="form-grid">

//                     <div class="field-grp">
//                         <label>Linked Lead *</label>
//                         <select id="rfq-lead" class="custom-input"></select>
//                     </div>

//                     <div class="field-grp">
//                         <label>Customer Name</label>
//                         <input id="rfq-cust" class="custom-input" readonly />
//                     </div>

//                     <div class="field-grp">
//                         <label>RFQ Reference *</label>
//                         <input id="rfq-ref" class="custom-input"/>
//                     </div>

//                     <div class="field-grp">
//                         <label>RFQ Type *</label>
//                         <select id="rfq-type" class="custom-input">
//                             <option>New</option>
//                             <option>Revised</option>
//                             <option>Amendment</option>
//                         </select>
//                     </div>

//                     <div class="field-grp">
//                         <label>Received Date *</label>
//                         <input type="date" id="rfq-date" class="custom-input"/>
//                     </div>

//                     <div class="field-grp">
//                         <label>Submission Deadline *</label>
//                         <input type="date" id="rfq-deadline" class="custom-input"/>
//                     </div>

//                     <div class="field-grp">
//                         <label>Product *</label>
//                       <select id="rfq-product" class="custom-input"></select>
//                     </div>

//                     <div class="field-grp">
//                         <label>Estimated Value</label>
//                         <input type="number" id="rfq-value" class="custom-input"/>
//                     </div>

//                 </div>

//                 <div class="field-grp full-width">
//                     <label>Scope *</label>
//                     <textarea id="rfq-scope" class="custom-input"></textarea>
//                 </div>

//                 <!-- 📎 ATTACH FIELD -->
//                 <div style="margin-top:20px;">
//                     <label>RFQ Document Attachment</label>
//                     <input type="file" id="rfq-file" class="custom-input"/>
//                     <div id="rfq-file-name" style="font-size:12px;margin-top:5px;color:#64748b;"></div>
//                 </div>

//                 <div class="form-actions">
//                     <button class="btn-onerieco-primary" id="save-rfq">Register RFQ</button>
//                     <button class="btn-onerieco-outline" onclick="load_view('rfq')">Cancel</button>
//                 </div>

//             </div>
//         </div>
//     `);

//     load_leads_for_rfq();
//     bind_rfq_filter_events();
//     load_items_for_rfq();
//     bind_rfq_events();
// }

// // ✅ NEW RFQ BUTTON CLICK
// // ✅ NEW RFQ BUTTON → LOAD CUSTOM UI
// $(document).off("click", "#new-rfq-btn").on("click", "#new-rfq-btn", function () {

//     // 👉 stay inside your OneRIECO layout
//     load_view("new-rfq");

// });
// function load_items_for_rfq() {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Item",
//             fields: ["name", "item_name"],
//             limit_page_length: 100
//         },
//         callback: function (r) {

//             let html = `<option value="">Select Item</option>`;

//             (r.message || []).forEach(d => {
//                 html += `
//                     <option value="${d.name}">
//                         ${d.name} · ${d.item_name || ''}
//                     </option>`;
//             });

//             $("#rfq-product").html(html);
//         }
//     });
// }

// function load_leads_for_rfq() {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: ["name", "company_name"],
//              filters: {
//                 qualification_status: "Qualified"   // ✅ FILTER ADDED
//             },
//             order_by: "creation desc"
//         },
//         callback: function(r) {

//             let html = `<option value="">Select Lead</option>`;

//             (r.message || []).forEach(d => {
//                 html += `
//                     <option value="${d.name}" data-cust="${d.company_name}">
//                         ${d.name} · ${d.company_name || ''}
//                     </option>`;
//             });

//             $("#rfq-lead").html(html);

//             // ✅ AUTO-FILL LEAD HERE (correct place)
//             if (window.selected_lead_for_rfq) {

//                 $("#rfq-lead")
//                     .val(window.selected_lead_for_rfq)
//                     .trigger("change");

//                 console.log("Auto-selected Lead:", window.selected_lead_for_rfq);

//                 // clear after use
//                 window.selected_lead_for_rfq = null;
//             }
//         }
//     });
// }

// $(document).on("change", "#rfq-file", function () {

//     let file = this.files[0];

//     if (file) {
//         $("#rfq-file-name").text("Selected: " + file.name);
//     }
// });
// function bind_rfq_events() {

//     // REMOVE OLD
//     $(document).off("click", "#save-rfq");

//     // ADD NEW (delegated binding)
//     $(document).on("click", "#save-rfq", function () {

//         let file = $("#rfq-file")[0].files[0];

//         let doc = {
//             doctype: "Customer RFQ",
//             lead: $("#rfq-lead").val(),
//             customer_name: $("#rfq-cust").val(),
//             rfq_reference: $("#rfq-ref").val(),
//             rfq_type: $("#rfq-type").val(),
//             received_date: $("#rfq-date").val(),
//             submission_deadline: $("#rfq-deadline").val(),
//             product: $("#rfq-product").val(),  // ✅ ITEM LINK
//             estimated_value: $("#rfq-value").val(),
//             scope: $("#rfq-scope").val()
//         };

//         // ✅ VALIDATION
//         if (!doc.lead || !doc.rfq_reference || !doc.received_date || !doc.product) {
//             frappe.msgprint("Please fill all required fields");
//             return;
//         }

//         // ================= FILE UPLOAD =================
//         if (file) {

//             let formData = new FormData();
//             formData.append("file", file);
//             formData.append("is_private", 1);

//             $.ajax({
//                 url: "/api/method/upload_file",
//                 type: "POST",
//                 data: formData,
//                 processData: false,
//                 contentType: false,

//                 // ✅ ADD THIS LINE (CRITICAL FIX)
//                 headers: {
//                     "X-Frappe-CSRF-Token": frappe.csrf_token
//                 },

//                 success: function (res) {

//                     console.log("Upload Success:", res);

//                     doc.rfq_document_attachment = res.message.file_url;

//                     save_rfq_doc(doc);
//                 },

//                 error: function (err) {
//                     console.error("Upload Error:", err);
//                     frappe.msgprint("File upload failed. Check console.");
//                 }
//             });

//         } else {
//             save_rfq_doc(doc);
//         }
//     });
// }

// function load_rfq_filters() {

//     // Industry
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Industry Type",
//             fields: ["name"]
//         },
//         callback: function(r) {

//             let html = `<option value="">All Industries</option>`;

//             (r.message || []).forEach(d => {
//                 html += `<option value="${d.name}">${d.name}</option>`;
//             });

//             $("#rfq-industry-filter").html(html);
//         }
//     });
// }
// function bind_rfq_filter_events() {

//     // 🔍 SEARCH (live typing)
//     $(document).off("keyup", "#rfq-search").on("keyup", "#rfq-search", function () {
//         load_rfq_data();
//     });

//     // 📊 STATUS FILTER
//     $(document).off("change", "#rfq-status-filter").on("change", "#rfq-status-filter", function () {
//         load_rfq_data();
//     });

//     // 🏭 INDUSTRY FILTER
//     $(document).off("change", "#rfq-industry-filter").on("change", "#rfq-industry-filter", function () {
//         load_rfq_data();
//     });

//     // 🧩 TAB FILTER (VERY IMPORTANT - YOU MISSED THIS)
//     $(document).off("click", ".tab").on("click", ".tab", function () {

//         $(".tab").removeClass("active");
//         $(this).addClass("active");

//         let status = $(this).data("status");

//         // sync with dropdown
//         $("#rfq-status-filter").val(status || "");

//         load_rfq_data();
//     });
// }
// function load_rfq_data() {
    
//     let filters = [];
//     let or_filters = [];

//     let search = $("#rfq-search").val();
//     let status = $("#rfq-status-filter").val();
//     let industry = $("#rfq-industry-filter").val();

//     // ✅ STATUS FILTER
//     if (status) {
//         filters.push(["status", "=", status]);
//     }

//     // ✅ SEARCH
//     if (search) {
//         or_filters = [
//             ["name", "like", `%${search}%`],
//             ["customer_name", "like", `%${search}%`],
//             ["rfq_reference", "like", `%${search}%`]
//         ];
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Customer RFQ",
//             fields: [
//                 "name",
//                 "lead",
//                 "customer_name",
//                 "rfq_reference",
//                 "rfq_type",
//                 "received_date",
//                 "submission_deadline",
//                 "product",
//                 "estimated_value",
//                 "rfq_document_attachment",
//                 "status"
//             ],
//             filters: filters,
//             or_filters: or_filters,
//             order_by: "creation desc"
//         },
//         callback: function(r) {

//             let data = r.message || [];
            

//             // 🔥 INDUSTRY FROM LEAD
//             let leads = [...new Set(data.map(d => d.lead).filter(Boolean))];

//             if (leads.length) {

//                 frappe.call({
//                     method: "frappe.client.get_list",
//                     args: {
//                         doctype: "Lead",
//                         fields: ["name", "industry"],
//                         filters: { name: ["in", leads] }
//                     },
//                     callback: function(res) {

//                         let map = {};
//                         (res.message || []).forEach(l => {
//                             map[l.name] = l.industry;
//                         });

//                         data.forEach(d => d.industry = map[d.lead]);

//                         // ✅ INDUSTRY FILTER
//                         if (industry) {
//                             data = data.filter(d => d.industry === industry);
//                         }

//                         render_rfq_table(data);
//                     }
//                 });

//             } else {
//                 render_rfq_table(data);
//             }
//         }
//     });
// }
// function render_rfq_table(data) {

//     if (!data.length) {
//         $("#rfq-table").html(`<div style="padding:20px;">No RFQs Found</div>`);
//         return;
//     }

//     let html = `
//     <table class="data-table">
//         <thead>
//             <tr>
//                 <th>RFQ ID</th>
//                 <th>Customer</th>
//                 <th>Reference</th>
//                 <th>Industry</th>
//                 <th>Status</th>
//                 <th>Deadline</th>
//                 <th>Value</th>
//                 <th>Attachment</th>
//                 <th>Actions</th>
//             </tr>
//         </thead>
//         <tbody>
//     `;

//     data.forEach(d => {

//         html += `
//         <tr>
//             <td style="color:#2563eb; cursor:pointer"
//                onclick="open_rfq_detail('${d.name}'); load_view('rfq-detail');">
//                 ${d.name}
//             </td>

//             <td><b>${d.customer_name || '-'}</b></td>

//             <td>${d.rfq_reference || '-'}</td>

//             <td>${d.industry || '-'}</td>

//             <td style="color:green; font-weight:bold;">
//     ${d.status}
// </td>

//             <td style="color:${is_deadline_close(d.submission_deadline) ? '#ef4444' : '#64748b'}">
//                 ${d.submission_deadline || '-'}
//             </td>

//             <td>₹${d.estimated_value || 0}</td>

//             <td>
//                 ${d.rfq_document_attachment 
//                     ? `<a href="${d.rfq_document_attachment}" target="_blank">📎</a>` 
//                     : '-'}
//             </td>
//             <td>
//             ${get_rfq_action(d)}
//             </td>


//         </tr>`;
//     });

//     $("#rfq-table").html(html + "</tbody></table>");
// }
// function update_rfq_sidebar_count() {

//     frappe.call({
//         method: "frappe.client.get_count",
//         args: {
//             doctype: "Customer RFQ"
//         },
//         callback: function(r) {

//             let count = r.message || 0;

//             //  WAIT until sidebar exists
//             let interval = setInterval(() => {

//                 if ($(".rfq-count").length) {

//                     $(".rfq-count").text(count);

//                     clearInterval(interval); // stop loop
//                 }

//             }, 200);
//         }
//     });
// }
// setTimeout(() => {
//     update_rfq_sidebar_count();
// }, 500);






// function load_rfq_detail_view(rfq_name) {

//     console.log("RFQ DETAIL FUNCTION:", rfq_name);

//     if (!rfq_name) {
//         $("#dynamic-content").html(`
//             <div style="padding:20px;color:red;">
//                 No RFQ selected. Please open from RFQ list.
//             </div>
//         `);
//         return;
//     }

//     $("#dynamic-content").html(`
//         <div style="padding:20px;">
//             Loading RFQ details...
//         </div>
//     `);

//     frappe.call({
//         method: "frappe.client.get",
//         args: {
//             doctype: "Customer RFQ",
//             name: rfq_name
//         },
//         callback: function(r) {

//             console.log("RFQ RESPONSE:", r);

//             if (!r.message) {
//                 $("#dynamic-content").html(`
//                     <div style="padding:20px;color:red;">
//                         RFQ not found: ${rfq_name}
//                     </div>
//                 `);
//                 return;
//             }

//             render_rfq_detail(r.message);
//         },

//         error: function(err) {
//             console.error("RFQ LOAD ERROR:", err);

//             $("#dynamic-content").html(`
//                 <div style="padding:20px;color:red;">
//                     Error loading RFQ. Check console.
//                 </div>
//             `);
//         }
//     });
// }
// // $(document).off("click", ".rfq-link").on("click", ".rfq-link", function () {

// //     let rfq_name = $(this).data("name");

// //     console.log("Opening RFQ:", rfq_name);

// //     window.current_rfq = rfq_name;

// //     load_view("rfq-detail");
// // });

// function render_rfq_detail(d) {

//     let rfq = d.name || "-";
//     let customer = d.customer_name || "-";
//     let reference = d.rfq_reference || "-";
//     let type = d.rfq_type || "-";
//     let received = d.received_date || "-";
//     let deadline = d.submission_deadline || "-";
//     let value = d.estimated_value || 0;
//     let product = d.product || "-";
//     let attachment = d.rfq_document_attachment || "";
//     let status = d.status || "Open";

//     // STATUS COLOR
//     let status_color = {
//         "Open": "#64748b",
//         "Under Review": "#f59e0b",
//         "Accepted": "#16a34a",
//         "No-Bid": "#ef4444"
//     }[status] || "#64748b";

//     // 🔵 PROGRESS TRACKER (STATIC LIKE YOUR UI)
//     let progress = `
//     <div style="display:flex; align-items:center; gap:20px;">
//         ${step("Registered")}
//         ${line()}
//         ${step("Feasibility OK")}
//         ${line()}
//         ${step("Clarifications")}
//         ${line()}
//         ${step("Bid Decision")}
//         ${line()}
//         ${step("Offer Initiated")}
//     </div>
//     `;

//     function step(label) {
//         return `
//         <div style="text-align:center; background:#dcfce7; padding:12px 20px; border-radius:10px;">
//             <div style="font-weight:700; color:#166534;">✔</div>
//             <div style="font-size:12px;">${label}</div>
//         </div>`;
//     }

//     function line() {
//         return `<div style="height:2px; flex:1; background:#22c55e;"></div>`;
//     }

//     let html = `
//     <div style="padding:20px;">

//         <!-- HEADER -->
//         <div class="top-header">
//             <div>
//                 <span class="page-title">RFQ Detail — ${rfq}</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>

//             <div>
//                 <span class="badge-status" style="background:${status_color}">
//                     ${status}
//                 </span>
//             </div>
//         </div>

//         <!-- PROGRESS -->
//         <div class="form-card" style="margin:20px 0;">
//             <div class="card-header">RFQ Progress Tracker</div>
//             <div style="padding:20px;">
//                 ${progress}
//             </div>
//         </div>

//         <div class="grid-2">

//             <!-- LEFT -->
//             <div class="form-card">
//                 <div class="card-header">RFQ Information</div>

//                 <div style="padding:20px;">
//                     <table class="data-table">
//                         <tr><td>Customer</td><td><b>${customer}</b></td></tr>
//                         <tr><td>RFQ Ref</td><td>${reference}</td></tr>
//                         <tr><td>RFQ Type</td><td>${type}</td></tr>
//                         <tr><td>Product</td><td>${product}</td></tr>
//                         <tr><td>Received</td><td>${received}</td></tr>
//                         <tr>
//                             <td>Deadline</td>
//                             <td style="color:${is_deadline_close(deadline) ? '#ef4444' : '#111'};">
//                                 ${deadline}
//                             </td>
//                         </tr>
//                         <tr><td>Value</td><td><b>₹${value}</b></td></tr>
//                         <tr>
//                             <td>Document</td>
//                             <td>
//                                 ${attachment ? `<a href="${attachment}" target="_blank">📎 View</a>` : '-'}
//                             </td>
//                         </tr>
//                     </table>
//                 </div>
//             </div>

//             <!-- RIGHT -->
//             <div class="form-card">
//                 <div class="card-header">Clarification Log</div>

//                 <div style="padding:20px;">
//                     <table class="data-table">
//                         <thead>
//                             <tr>
//                                 <th>Ref</th>
//                                 <th>Query</th>
//                                 <th>Status</th>
//                             </tr>
//                         </thead>
//                         <tbody>
                           
//                         </tbody>
//                     </table>
//                 </div>
//             </div>

//         </div>

//         <!-- SCOPE -->
//         <div class="form-card" style="margin-top:20px;">
//             <div class="card-header">Technical Scope</div>
//             <div style="padding:20px;">
//                 ${d.scope || "No scope provided"}
//             </div>
//         </div>

//         <!-- TIMELINE -->
//         <div class="form-card" style="margin-top:20px;">
//             <div class="card-header">Activity Timeline</div>
//             <div style="padding:20px; font-size:13px;">
//                 <div>✔ RFQ Created</div>
//                 <div>✔ Under Review</div>
//                 <div>✔ Offer Initiated</div>
//             </div>
//         </div>

//     </div>
//     `;

//     $("#dynamic-content").html(html);
// }

// function save_rfq_doc(doc) {

//     frappe.call({
//         method: "frappe.client.insert",
//         args: { doc: doc },
//         callback: function (r) {

//             if (!r.exc) {
//                 frappe.show_alert({
//                     message: "RFQ Saved Successfully",
//                     indicator: "green"
//                 });
//                 update_rfq_sidebar_count();

//                 load_view("rfq");
//             }
//         },
//         error: function(err) {
//             console.error("RFQ Save Error:", err);
//             frappe.msgprint("Error while saving RFQ. Check console.");
//         }
//     });
// }



/* ================= ORDER ================= */

// function load_order_list() {

//     $("#dynamic-content").html(`
//         <div class="top-header"><span class="page-title">Order Register</span></div>
//         <div class="form-wrapper"><div class="form-card"><div id="order-table"></div></div></div>
//     `);

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Sales Order",
//             fields: ["name","customer","grand_total","status"],
//             order_by: "creation desc"
//         },
//         callback: function(r) {

//             let html = `<table class="data-table"><thead>
//                 <tr><th>Order</th><th>Customer</th><th>Value</th><th>Status</th></tr>
//             </thead><tbody>`;

//             (r.message || []).forEach(d => {
//                 html += `
//                 <tr>
//                     <td onclick="frappe.set_route('Form','Sales Order','${d.name}')" style="cursor:pointer;color:#2563eb">${d.name}</td>
//                     <td>${d.customer || ''}</td>
//                     <td>₹${d.grand_total || 0}</td>
//                     <td>${d.status || ''}</td>
//                 </tr>`;
//             });

//             $("#order-table").html(html + "</tbody></table>");
//         }
//     });
// }

// function load_new_order() {
//     frappe.set_route("Form", "Sales Order", "new-sales-order");
// }
// =====================
// DASHBOARD VIEW
// =====================
// function load_dashboard_content() {

//     $("#dynamic-content").html(`

//         <!-- HEADER -->
//         <div class="top-header">
//             <div>
//                 <span class="page-title">Sales Dashboard</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>

//             <div class="user-profile">
//                 <span class="avatar" id="dashboardAvatar">U</span>
//                 <span class="user-text" id="dashboardUser">Loading...</span>
//             </div>
//         </div>

//         <div class="form-wrapper">

//             <!-- ===== KPI CARDS ===== -->
//             <div class="stats-grid">

//                 <div class="stat-card" style="border-top:4px solid #3b82f6">
//                     <div>Total Leads (MTD)</div>
//                     <div class="stat-value" id="mtd-leads">0</div>
//                     <div style="font-size:12px;color:#16a34a;">▲ vs last month</div>
//                 </div>

//                 <div class="stat-card" style="border-top:4px solid #16a34a">
//                     <div>Active Offers</div>
//                     <div class="stat-value" id="active-offers">0</div>
//                     <div style="font-size:12px;color:#16a34a;">Pipeline</div>
//                 </div>

//                 <div class="stat-card" style="border-top:4px solid #f59e0b">
//                     <div>Orders Booked (MTD)</div>
//                     <div class="stat-value" id="mtd-orders">0</div>
//                     <div style="font-size:12px;">Value</div>
//                 </div>

//                 <div class="stat-card" style="border-top:4px solid #ef4444">
//                     <div>Offer Conversion Rate</div>
//                     <div class="stat-value" id="conversion-rate">0%</div>
//                     <div style="font-size:12px;color:#ef4444;">▼ vs last quarter</div>
//                 </div>

//             </div>

//             <!-- ===== FUNNEL + INDUSTRY ===== -->
//             <div class="grid-2" style="margin-top:20px">

//                 <!-- FUNNEL -->
//                 <div class="form-card">
//                     <div class="card-header">
//                         <span>Lead Funnel — April 2025</span>
//                     </div>

//                     <div style="padding:20px">

//                         <div class="funnel-row">

//                             <div class="funnel-stage" style="background:#e0f2fe; padding:15px; border-radius:10px;">
//                                 <div class="funnel-num" id="funnel-new">0</div>
//                                 <div>New Leads</div>
//                             </div>

//                             <div>›</div>

//                             <div class="funnel-stage" style="background:#dcfce7; padding:15px; border-radius:10px;">
//                                 <div class="funnel-num" id="funnel-qualified">0</div>
//                                 <div>Qualified</div>
//                             </div>

//                             <div>›</div>

//                             <div class="funnel-stage" style="background:#fef3c7; padding:15px; border-radius:10px;">
//                                 <div class="funnel-num" id="funnel-offers">0</div>
//                                 <div>Offers Sent</div>
//                             </div>

//                             <div>›</div>

//                             <div class="funnel-stage" style="background:#dcfce7; padding:15px; border-radius:10px;">
//                                 <div class="funnel-num" id="funnel-won">0</div>
//                                 <div>Won</div>
//                             </div>

//                         </div>

//                         <div style="margin-top:10px; font-size:12px; color:#64748b;">
//                             Lead → Win conversion auto calculated
//                         </div>

//                     </div>
//                 </div>

//                 <!-- INDUSTRY -->
//                 <div class="form-card">
//                     <div class="card-header">
//                         <span>Leads by Industry</span>
//                     </div>

//                     <div style="padding:20px" id="industry-bars">
//                         Loading...
//                     </div>
//                 </div>

//             </div>

//             <!-- ===== PENDING ACTIONS ===== -->
//             <div class="form-card" style="margin-top:20px">

//                 <div class="card-header">
//                     <span>Pending Actions — My Team</span>
//                 </div>

//                 <div id="pending-actions-table"></div>

//             </div>

//         </div>
//     `);

//     load_dashboard_data();
//     load_pending_actions();
//     load_user();
//     load_industry_bars();
// }
// function load_industry_bars() {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: [
//                 "industry",
//                 "count(name) as count"
//             ],
//             group_by: "industry",
//             order_by: "count desc"
//         },
//         callback: function (r) {
//             render_industry_bars(r.message);
//         }
//     });
// }
// function render_industry_bars(data) {

//     if (!data || data.length === 0) {
//         $("#industry-bars").html("No data found");
//         return;
//     }

//     let max = Math.max(...data.map(d => d.count));

//     let colors = [
//         "#185FA5", "#3B6D11", "#854F0B",
//         "#993556", "#888780", "#D97706"
//     ];

//     let html = "";

//     data.forEach((d, i) => {

//         let width = (d.count / max) * 100;

//         html += `
//             <div class="bar-row">
                
//                 <div style="display:flex; justify-content:space-between; font-size:12px;">
//                     <span>${d.industry || "Others"}</span>
//                     <span>${d.count} leads</span>
//                 </div>

//                 <div class="bar-track">
//                     <div class="bar-fill"
//                         style="width:${width}%; background:${colors[i % colors.length]};">
//                     </div>
//                 </div>

//             </div>
//         `;
//     });

//     $("#industry-bars").html(html);
// }
// function load_pending_actions() {

//     let rows = [];

//     // ================= RFQ (Deadline Based)
//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Customer RFQ",
//             fields: ["name","customer_name","submission_deadline","owner","status"],
//             limit_page_length: 10
//         },
//         callback: function(r) {

//             (r.message || []).forEach(d => {

//                 if (!d.submission_deadline) return;

//                 let overdue = new Date(d.submission_deadline) < new Date();

//                 rows.push({
//                     type: "RFQ — Submission",
//                     ref: d.name,
//                     customer: d.customer_name,
//                     owner: d.owner,
//                     date: d.submission_deadline,
//                     status: overdue ? "Overdue" : "Pending",
//                     action: "View RFQ"
//                 });
//             });

//             load_lead_actions(rows);
//         }
//     });
// }

// function load_lead_actions(rows) {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Lead",
//             fields: ["name","company_name","lead_owner","creation","qualification_status"],
//             limit_page_length: 10
//         },
//         callback: function(r) {

//             (r.message || []).forEach(d => {

//                 let age = Math.floor((new Date() - new Date(d.creation)) / (1000*60*60*24));

//                 if (age > 7) {
//                     rows.push({
//                         type: "Lead — Follow-up",
//                         ref: d.name,
//                         customer: d.company_name,
//                         owner: d.lead_owner,
//                         date: age + " days ago",
//                         status: age > 21 ? "Overdue" : "Pending",
//                         action: "Open Lead"
//                     });
//                 }
//             });

//             load_offer_actions(rows);
//         }
//     });
// }
// function load_offer_actions(rows) {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Quotation",
//             fields: ["name","party_name","valid_till","owner","status"],
//             filters: { status: ["in", ["Draft","Submitted"]] },
//             limit_page_length: 10
//         },
//         callback: function(r) {

//             (r.message || []).forEach(d => {

//                 let overdue = d.valid_till && new Date(d.valid_till) < new Date();

//                 rows.push({
//                     type: "Offer — Approval",
//                     ref: d.name,
//                     customer: d.party_name,
//                     owner: d.owner,
//                     date: d.valid_till,
//                     status: overdue ? "Overdue" : "Pending",
//                     action: "View Offer"
//                 });
//             });

//             load_order_actions(rows);
//         }
//     });
// }

// function load_order_actions(rows) {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Sales Order",
//             fields: ["name","customer","transaction_date","owner","status"],
//             filters: { status: ["!=", "Completed"] },
//             limit_page_length: 10
//         },
//         callback: function(r) {

//             (r.message || []).forEach(d => {

//                 rows.push({
//                     type: "Order — Approval",
//                     ref: d.name,
//                     customer: d.customer,
//                     owner: d.owner,
//                     date: d.transaction_date,
//                     status: d.status || "Pending",
//                     action: "View Order"
//                 });
//             });

//             map_owner_names_and_render(rows);
//         }
//     });
// }
// function render_pending_table(rows) {

//     if (!rows.length) {
//         $("#pending-actions-table").html("No pending actions");
//         return;
//     }

//     let html = `
//     <table class="data-table">
//         <thead>
//             <tr>
//                 <th>Type</th>
//                 <th>Reference</th>
//                 <th>Customer</th>
//                 <th>Assigned To</th>
//                 <th>Due Date</th>
//                 <th>Status</th>
//                 <th>Action</th>
//             </tr>
//         </thead>
//         <tbody>
//     `;

//     rows.slice(0, 8).forEach(d => {

//         html += `
//         <tr>
//             <td>${d.type}</td>

//             <td style="color:#2563eb; cursor:pointer"
//                 onclick="handle_pending_action('${d.ref}','${d.action}')">
//                 ${d.ref}
//             </td>

//             <td>${d.customer || '-'}</td>
//             <td>${d.owner || '-'}</td>

//             <td>${d.date || '-'}</td>

//             <td>
//                 <span class="badge-status" style="background:${d.status === 'Overdue' ? '#ef4444' : '#f59e0b'}">
//                     ${d.status}
//                 </span>
//             </td>

//             <td>
//                 <button class="act-btn"
//                     onclick="handle_pending_action('${d.ref}','${d.action}')">
//                     ${d.action}
//                 </button>
//             </td>
//         </tr>
//         `;
//     });

//     $("#pending-actions-table").html(html + "</tbody></table>");
// }
// function map_owner_names_and_render(rows) {

//     let users = [...new Set(rows.map(r => r.owner).filter(Boolean))];

//     if (!users.length) {
//         render_pending_table(rows);
//         return;
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "User",
//             fields: ["name", "full_name"],
//             filters: {
//                 name: ["in", users]
//             }
//         },
//         callback: function(res) {

//             let user_map = {};

//             (res.message || []).forEach(u => {
//                 user_map[u.name] = u.full_name;
//             });

//             // ✅ Replace email with full name
//             rows.forEach(r => {
//                 r.owner = user_map[r.owner] || r.owner;
//             });

//             render_pending_table(rows);
//         }
//     });
// }
// function handle_pending_action(name, action) {

    
//     if (action.includes("RFQ")) {

//         // ✅ Store RFQ globally (optional if needed later)
//         window.current_rfq = name;

//         // ✅ Navigate to Offer Workflow sidebar
//             load_view("workflows");
//     }
//     else if (action.includes("Lead")) {
//         frappe.set_route("Form", "Lead", name);
//     }
//     else if (action.includes("Offer")) {
//         frappe.set_route("Form", "Quotation", name);
//     }
//     else if (action.includes("Order")) {
//         frappe.set_route("Form", "Sales Order", name);
//     }
// }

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
//             let rate = new_leads ? ((won / new_leads) * 100).toFixed(1) : 0;
//             $("#conversion-rate").text(rate + "%");
//         }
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
// function action_btn(d, stale) {
//     if (stale) return `<button class="act-btn" data-name="${d.name}" data-field="qualification_status" data-value="Stale">Escalate</button>`;
//     if (d.status === "Lead") return `<button class="act-btn" data-name="${d.name}" data-field="status" data-value="Open">Open</button>`;
//     if (d.qualification_status === "Qualified") {
//     return `
//         <button
//             onclick="create_rfq_from_lead('${d.name}')"
//             style="background:#ecfeff; color:#0891b2; border:none; padding:6px 12px; border-radius:20px; cursor:pointer;">
//             Create RFQ
//         </button>
//     `;
// }
//    // ✅ FIX HERE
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
// // NEW LEAD VIEW
// // =====================
// function load_new_lead_content() {
//     $("#dynamic-content").html(`
//         <div class="top-header">
//             <div><span class="page-title">New Lead</span><span class="fy-tag">FY 2025-26</span></div>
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










// function load_workflow_page() {

//     $("#dynamic-content").html(`

//         <div class="top-header">
//             <div>
//                 <span class="page-title">Offer Workflow</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>
//         </div>

//         <div class="form-wrapper">

//             <!-- FILTER -->
//             <div class="filter-bar" style="margin-bottom:20px">
//                 <span style="font-size:13px;color:var(--text-muted);flex-shrink:0">
//                     Viewing offer:
//                 </span>
//                 <select id="offer-select" style="width:280px"></select>
//             </div>

//             <div class="grid-2">

//                 <!-- LEFT -->
//                 <div>
//                     <div class="card" style="margin-bottom:14px">
//                         <div class="card-header">
//                             <div class="card-title">Approval Workflow Progress</div>
//                             <span class="badge badge-amber" id="wf-stage-badge"></span>
//                         </div>
//                         <div class="card-body" id="wf-steps-container"></div>
//                     </div>
//                 </div>

//                 <!-- RIGHT -->
//                 <div>

//                     <!-- SUMMARY -->
//                     <div class="card" style="margin-bottom:14px">
//                         <div class="card-header">
//                             <div class="card-title">Offer Summary</div>
//                         </div>
//                         <div class="card-body">
//                             <table class="info-table" id="wf-summary-table"></table>
//                         </div>
//                     </div>

//                     <!-- DEVIATIONS -->
//                     <div class="card" style="margin-bottom:14px">
//                         <div class="card-header">
//                             <div class="card-title">Deviations Requiring Approval</div>
//                             <span class="badge badge-red" id="wf-dev-badge"></span>
//                         </div>
//                         <div class="card-body" id="wf-deviations-content"></div>
//                     </div>

//                     <!-- TIMELINE -->
//                     <div class="card">
//                         <div class="card-header">
//                             <div class="card-title">Internal Activity Log</div>
//                         </div>
//                         <div class="card-body">
//                             <div class="timeline" id="wf-timeline"></div>
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     `);

//     load_offers_dropdown();
// }


// function load_offers_dropdown() {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Offer Details",
//             fields: ["name", "customer_name", "product_name", "date"],
//             order_by: "creation desc",
//             limit_page_length: 100
//         },
//         callback: function(r) {

//             let data = r.message || [];
//             let options = '';

//             data.forEach(d => {
//                 options += `
//                     <option value="${d.name}">
//                         ${d.name} — ${d.customer_name || ''} — ${d.product_name || ''}
//                     </option>
//                 `;
//             });

//             $("#offer-select").html(options);

//             if (data.length) {
//                 render_workflow(data[0].name);
//             }
//         }
//     });

//     $(document).on("change", "#offer-select", function () {
//         render_workflow(this.value);
//     });
// }
// function render_workflow(name) {

//     frappe.call({
//         method: "frappe.client.get",
//         args: {
//             doctype: "Product Offer Details",
//             name: name
//         },
//         callback: function(res) {

//             let doc = res.message;

//             render_summary(doc);
//             render_workflow_steps(doc);
//             render_deviations(doc);
//             render_timeline(doc.name);
//         }
//     });
// }
// function render_workflow_steps(doc) {

//     let flow = [
//         "Draft",
//         "Open",
//         "Under Review",
//         "Approved",
//         "Submitted",
//         "Accepted"
//     ];

//     let current = doc.workflow_state || "Draft";

//     let index = flow.indexOf(current);
//     if (index === -1) index = 0;

//     $("#wf-stage-badge").text(`Stage ${index + 1} of ${flow.length}`);

//     let html = '';

//     flow.forEach((s, i) => {

//         let icon = "○";
//         let color = "#94a3b8";

//         if (i < index) {
//             icon = "✔";
//             color = "#16a34a";
//         } else if (i === index) {
//             icon = "●";
//             color = "#2563eb";
//         }

//         html += `
//             <div style="margin-bottom:10px; color:${color}; font-weight:600;">
//                 ${icon} ${s}
//             </div>
//         `;
//     });

//     $("#wf-steps-container").html(html);
// }
// function render_summary(doc) {

//     $("#wf-summary-table").html(`
//         <tr><td>Customer</td><td><strong>${doc.customer_name || '-'}</strong></td></tr>
//         <tr><td>Product</td><td>${doc.product_name || '-'}</td></tr>
//         <tr><td>Offer No</td><td>${doc.name}</td></tr>
//         <tr><td>Date</td><td>${doc.date || '-'}</td></tr>
//         <tr><td>Contact</td><td>${doc.contact_name || '-'}</td></tr>
//     `);
// }
// function render_deviations(doc) {

//     let deviations = [];

//     if (!doc.contact_name) {
//         deviations.push("Contact person missing");
//     }

//     if (!doc.customer_name) {
//         deviations.push("Customer not selected");
//     }

//     if (!deviations.length) {
//         $("#wf-deviations-content").html("No deviations");
//         $("#wf-dev-badge").text("0");
//         return;
//     }

//     let html = deviations.map(d => `<div class="dev-item">${d}</div>`).join("");

//     $("#wf-deviations-content").html(html);
//     $("#wf-dev-badge").text(deviations.length + " Deviations");
// }
// function render_timeline(name) {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Comment",
//             filters: {
//                 reference_doctype: "Product Offer Details",
//                 reference_name: name
//             },
//             fields: ["content", "owner", "creation"],
//             order_by: "creation desc"
//         },
//         callback: function(r) {

//             let html = '';

//             (r.message || []).forEach(c => {

//                 html += `
//                     <div class="tl-item">
//                         <div class="tl-dot">✔</div>
//                         <div class="tl-body">
//                             <div class="tl-title">${c.content}</div>
//                             <div class="tl-time">
//                                 ${c.owner} · ${frappe.datetime.str_to_user(c.creation)}
//                             </div>
//                         </div>
//                     </div>
//                 `;
//             });

//             $("#wf-timeline").html(html || "No activity");
//         }
//     });
// }




// function load_offer_form() {

//     let lead = localStorage.getItem("selected_lead_for_offer") || "";
//     let product = localStorage.getItem("selected_product_for_offer") || "";
//     let customer = localStorage.getItem("selected_customer_for_offer") || "";
//     let estimated_value = localStorage.getItem("selected_estimated_value") || "";

// console.log("📥 RECEIVED estimated_value:", estimated_value);

//     // clear after use
//     localStorage.removeItem("selected_product_for_offer");
//     localStorage.removeItem("selected_customer_for_offer");
//     // localStorage.removeItem("selected_estimated_value");
    

//     frappe.call({
//         method: "frappe.client.get",
//         args: {
//             doctype: "Web Form",
//             name: "product-offer-form"
//         },
//         callback: function (r) {

//             console.log("WEB FORM RESPONSE:", r);

//             if (!r.message) {
//                 $("#dynamic-content").html("Web Form not found");
//                 return;
//             }

//             let web_form = r.message;
//             let fields = web_form.web_form_fields || [];

//             if (!fields.length) {
//                 $("#dynamic-content").html("No fields found in Web Form");
//                 return;
//             }

//             let html = build_offer_form(fields, lead, web_form);

//             // ✅ 1. RENDER FIRST
//             $("#dynamic-content").html(html);

//             bind_offer_autofill();

//             // =========================================
//             // ✅ 2. THEN SET VALUES (VERY IMPORTANT)
//             // =========================================
//             setTimeout(() => {

//                // ✅ STEP 1: SET VALUE FIRST
//     if (estimated_value && $("#offered_amount").length) {
//     $("#offered_amount").val(estimated_value);
//     console.log("✅ OFFERED AMOUNT SET:", estimated_value);
// }


//                 // ✅ SET PRODUCT FROM RFQ
//                 // if (product && $("#product_name").length) {
//                 //     $("#product_name").val(product);
//                 //     console.log("Product Set:", product);
//                 // }
//                 if (product && $("#product_name").length) {

//                     $("#product_name").val(product);

//                     fetch_ptd_doc(product, function (doc) {

//                         if (!doc) {
//                             console.error("No PTD found");
//                             return;
//                         }

//                         console.log("PTD:", doc);

                    

//         // =========================
//         // ✅ 1. FILL DROPDOWN
//         // =========================
//         let dropdown = $("#layout_option");

//         if (dropdown.length) {

//             let layouts = doc.prd_layout || [];

//             console.log("📦 PRD_LAYOUT:", layouts);

//             if (layouts.length) {

//                 let options = `<option value="">Select Layout</option>`;

//                 layouts.forEach(row => {

//                     let val = row.parameter;   // ✅ your correct field

//                     if (val) {
//                         options += `<option value="${val}">${val}</option>`;
//                     }
//                 });

//                 dropdown.html(options);

//             } else {
//                 dropdown.html(`<option>No Layout Found</option>`);
//             }
//         }

//                         // 🔥 FILL ALL TABLES
//                         render_child_table("site_condition", doc.prd_layout || []);
//                         render_child_table("offer_performance_parameter", doc.performance_parameter || []);
//                         render_child_table("offer_design_basis", doc.design_basis || []);

                        

//                     });
//                 }
//                 // ✅ SET CUSTOMER FROM RFQ
//                 if (customer && $("#customer_name").length) {
//                     $("#customer_name").val(customer);
//                     console.log("Customer Set:", customer);
//                 }
                


//                 // ✅ SET OFFER NO FROM BACKEND
//                 if ($("#offer_no").length) {
//                     set_offer_no_from_backend();
//                 } else {
//                     console.error("Offer No field not found in DOM");
//                 }

//             }, 300); // wait for DOM render
//         }
//     });
// }
// function build_offer_form(fields, lead) {

//     let html = `
//         <div class="top-header">
//             <div>
//                 <span class="page-title">Create Product Offer</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>
//         </div>

//         <div class="form-wrapper">
//             <div class="form-card">

//                 <div class="card-header">
//                     <div class="card-title">Offer Form</div>
//                 </div>

//                 <div class="form-grid">
//     `;

//     fields.forEach(f => {

//         let fieldname = f.fieldname;
//         // HIDE THESE FIELDS (ADD THIS BLOCK)
//     const hidden_fields = ["approver", "product","quantity"]; // add any fieldnames you want to hide

//     if (hidden_fields.includes(fieldname)) {
//         return; // skip rendering
//     }
//         let label = f.label;
//         let fieldtype = f.fieldtype;

//         if (!label || !fieldname) return;

//         let value = (fieldname === "lead") ? lead : "";

//         // =========================
//         // SECTION BREAK
//         // =========================
//         if (fieldtype === "Section Break") {
//             html += `
//                 </div>
//                 <div class="section-break">
//                     <h4>${label || ""}</h4>
//                 </div>
//                 <div class="form-grid">
//             `;
//             return;
//         }



//         // =========================
//         // COLUMN BREAK
//         // =========================
//         if (fieldtype === "Column Break") {
//             html += `<div class="column-break"></div>`;
//             return;
//         }

//         // =========================
//         // DATA / SMALL TEXT
//         // =========================
//         if (fieldtype === "Data" || fieldtype === "Small Text") {

//         // ✅ SPECIAL CASE: OFFER NO FIELD
//         if (fieldname === "offer_no") {

//             html += `
//                 <div class="field-grp">
//                     <label>${label}</label>
//                     <input id="offer_no" class="custom-input" readonly />
//                 </div>
//             `;

//         } else {

//             html += `
//                 <div class="field-grp">
//                     <label>${label}</label>
//                     <input id="${fieldname}" class="custom-input" value="${value}" />
//                 </div>
//             `;
//         }
//     }

//         // =========================
//         // INT / FLOAT / CURRENCY
//         // =========================
//         else if (["Int", "Float", "Currency"].includes(fieldtype)) {

//             html += `
//                 <div class="field-grp">
//                     <label>${label}</label>
//                     <input type="number" id="${fieldname}" class="custom-input" value="${value}" />
//                 </div>
//             `;
//         }
        

//         // =========================
//         // TEXT AREA
//         // =========================
//         else if (["Text", "Long Text", "Text Editor"].includes(fieldtype)) {

//             html += `
//                 <div class="field-grp full-width">
//                     <label>${label}</label>
//                     <textarea id="${fieldname}" class="custom-input"></textarea>
//                 </div>
//             `;
//         }
        

//         // =========================
//         // SELECT
//         // =========================
//        else if (fieldtype === "Select") {

//     //  SPECIAL CASE: Layout Dropdown (Dynamic)
//     if (fieldname === "layout_option") {

//         html += `
//             <div class="field-grp">
//                 <label>${label}</label>
//                 <select id="layout_option" class="custom-input">
//                     <option value="">Loading layouts...</option>
//                 </select>
//             </div>
//         `;

//         //  Fetch layouts AFTER render
//         // setTimeout(() => {
//         //     load_layout_dropdown();
//         // }, 300);

//     } else {

//         let options = (f.options || "").split("\n").filter(Boolean);

//         html += `
//             <div class="field-grp">
//                 <label>${label}</label>
//                 <select id="${fieldname}" class="custom-input">
//                     <option value="">Select</option>
//                     ${options.map(o => `<option value="${o}">${o}</option>`).join("")}
//                 </select>
//             </div>
//         `;
//     }
// }
//         // =========================
//         // LINK FIELD (Product → Item)
//         // =========================
//        else if (fieldtype === "Link") {

//     if (fieldname === "product_name") {

//         html += `
//             <div class="field-grp">
//                 <label>${label}</label>
//                 <input 
//                     id="product_name"
//                     class="custom-input"
//                     readonly
//                 />
//             </div>
//         `;

//     } else {

//         html += `
//             <div class="field-grp">
//                 <label>${label}</label>
//                 <input 
//                     id="${fieldname}" 
//                     class="custom-input link-field"
//                     data-doctype="${f.options}"
//                 />
//                 <div class="suggest-box" id="suggest-${fieldname}"></div>
//             </div>
//         `;
//     }

// }

//         // =========================
//         // TABLE (Placeholder UI)
//         // =========================
//        else if (fieldtype === "Table") {

//     let child_doctype = f.options;

//     html += `
//         <div class="field-grp full-width table-block">
//             <label>${label}</label>

//             <div id="table-${fieldname}" class="table-wrapper">
//                 Loading table...
//             </div>
//         </div>
//     `;

//     // 🔥 move rendering AFTER DOM load
//     setTimeout(() => {

//         frappe.model.with_doctype(child_doctype, function () {

//             let meta = frappe.get_meta(child_doctype);

//             let fields = meta.fields.filter(f =>
//                 !["Section Break", "Column Break"].includes(f.fieldtype)
//             );

//             let table_html = `
//                 <table class="custom-table">
//                     <thead>
//                         <tr>
//                             <th style="width:50px;">#</th>
//                             ${fields.map(f => `
//                                 <th style="min-width:120px;">
//                                     ${f.label}
//                                 </th>
//                             `).join("")}
//                         </tr>
//                     </thead>

//                     <tbody>
//                         ${[1,2,3].map(row => `
//                             <tr>
//                                 <td>${row}</td>

//                                 ${fields.map(f => `
//                                     <td>
//                                         <input 
//                                             class="custom-input table-input"
//                                             data-field="${f.fieldname}"
//                                         />
//                                     </td>
//                                 `).join("")}
//                             </tr>
//                         `).join("")}
//                     </tbody>
//                 </table>
//             `;

//             $("#table-" + fieldname).html(table_html);

//         });

//     }, 300);
// }
//     });

//     html += `
//                 </div>

//                 <div class="form-actions">
//                     <button class="btn-onerieco-primary" id="save-offer">Save Offer</button>
//                     <button class="btn-onerieco-outline" onclick="load_view('offers')">Cancel</button>
//                 </div>

//             </div>
//         </div>
//     `;

//     return html;
// }



// function load_layout_dropdown(product) {

//     console.log("🔥 PRODUCT:", product);

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Technical Details",
//             filters: { product: product },
//             fields: ["name"],
//             limit_page_length: 1,
//             ignore_permissions: 1
//         },
//         callback: function (r) {

//             console.log("📦 PTD LIST:", r);

//             if (!r.message || !r.message.length) {
//                 console.error("❌ No Product Technical Details found");
//                 $("#layout_option").html(`<option>No PTD found</option>`);
//                 return;
//             }

//             let docname = r.message[0].name;

//             console.log("👉 PTD NAME:", docname);

//             frappe.call({
//                 method: "frappe.client.get",
//                 args: {
//                     doctype: "Product Technical Details",
//                     name: docname
//                 },
//                 callback: function (res) {

//                     console.log("📦 FULL PTD DOC:", res);

//                     let doc = res.message;

//                     // 🔥 CHECK CHILD TABLE NAME HERE
//                     console.log("👉 CHILD TABLE:", doc.prd_layout);

//                     let layouts = doc.prd_layout || [];

//                     if (!layouts.length) {
//                         console.error("❌ No rows in prd_layout");
//                         $("#layout_option").html(`<option>No Layouts</option>`);
//                         return;
//                     }

//                     let options = `<option value="">Select Layout</option>`;

//                     layouts.forEach(row => {
//                         console.log("👉 ROW:", row);

//                         // 🔥 CHECK FIELDNAME HERE
//                         let val = row.product_layout;

//                         if (val) {
//                             options += `<option value="${val}">${val}</option>`;
//                         }
//                     });

//                     $("#layout_option").html(options);
//                 }
//             });
//         }
//     });
// }
// $(document).on("change", "#product_name", function () {
//     load_layout_dropdown();
// });
// function fetch_ptd_doc(product, callback) {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Technical Details",
//             filters: { product: product },
//             fields: ["name"],
//             limit_page_length: 1
//         },
//         callback: function (r) {

//             if (!r.message.length) {
//                 callback(null);
//                 return;
//             }

//             frappe.call({
//                 method: "frappe.client.get",
//                 args: {
//                     doctype: "Product Technical Details",
//                     name: r.message[0].name
//                 },
//                 callback: function (res) {
//                     callback(res.message);
//                 }
//             });
//         }
//     });
// }
// // function render_child_table(fieldname, rows) {

// //     // ✅ Define columns per table
// //     const column_map = {
// //         site_condition: [
// //             { fieldname: "parameter", label: "Parameter" },
// //             { fieldname: "range", label: "Range" },
// //             { fieldname: "value", label: "Value" }
// //         ],
// //         offer_performance_parameter: [
// //             { fieldname: "parameter", label: "Parameter" },
// //             { fieldname: "value", label: "Value" }
// //         ],
// //         offer_design_basis: [
// //             { fieldname: "parameter", label: "Parameter" },
// //             { fieldname: "value", label: "Value" }
// //         ]
// //     };

// //     let columns = column_map[fieldname];

// //     if (!columns) {
// //         console.error("No column config for", fieldname);
// //         return;
// //     }

// //     // ✅ Build table
// //     let html = `
// //         <table class="custom-table">
// //             <thead>
// //                 <tr>
// //                     <th>#</th>
// //                     ${columns.map(col => `<th>${col.label}</th>`).join("")}
// //                 </tr>
// //             </thead>
// //             <tbody>
// //                 ${(rows.length ? rows : [{}]).map((row, i) => `
// //                     <tr>
// //                         <td>${i + 1}</td>

// //                         ${columns.map(col => `
// //                             <td>
// //                                 <input class="custom-input table-input"
// //                                     value="${row[col.fieldname] || ""}">
// //                             </td>
// //                         `).join("")}

// //                     </tr>
// //                 `).join("")}
// //             </tbody>
// //         </table>
// //     `;

// //     $("#table-" + fieldname).html(html);
// // }

// function render_child_table(fieldname, rows) {

//     // 🔥 STATIC SITE CONDITION TABLE
//     if (fieldname === "site_condition") {

//         let static_rows = [
//             { parameter: "RH Value (%)", range: "≤ 95%", value: "" },
//             { parameter: "Elevation from MSL (m)", range: "0 – 1000 m", value: "" },
//             { parameter: "Temperature Min to Max", range: "15°C – 40°C", value: "" },
//             { parameter: "Wind velocity (m/s)", range: "≤ 47 m/s", value: "" },
//             { parameter: "Seismic zone", range: "II / III", value: "" }
//         ];

//         let html = `
//             <table class="custom-table">
//                 <thead>
//                     <tr>
//                         <th>#</th>
//                         <th>Parameter</th>
//                         <th>Range</th>
//                         <th>Value</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     ${static_rows.map((row, i) => `
//                         <tr>
//                             <td>${i + 1}</td>
//                             <td><input class="custom-input" value="${row.parameter}" readonly></td>
//                             <td><input class="custom-input" value="${row.range}" readonly></td>
//                             <td><input class="custom-input" value="${row.value}"></td>
//                         </tr>
//                     `).join("")}
//                 </tbody>
//             </table>
//         `;

//         $("#table-site_condition").html(html);
//         return;
//     }

//     // ✅ EXISTING LOGIC (for other tables)
//     const column_map = {
//         offer_performance_parameter: [
//             { fieldname: "parameter", label: "Parameter" },
//             { fieldname: "value", label: "Value" }
//         ],
//         offer_design_basis: [
//             { fieldname: "parameter", label: "Parameter" },
//             { fieldname: "value", label: "Value" }
//         ]
//     };

//     let columns = column_map[fieldname];
//     if (!columns) return;

//     let html = `
//         <table class="custom-table">
//             <thead>
//                 <tr>
//                     <th>#</th>
//                     ${columns.map(col => `<th>${col.label}</th>`).join("")}
//                 </tr>
//             </thead>
//             <tbody>
//                 ${(rows || []).map((row, i) => `
//                     <tr>
//                         <td>${i + 1}</td>
//                         ${columns.map(col => `
//                             <td>
//                                 <input class="custom-input"
//                                        value="${row[col.fieldname] || ""}">
//                             </td>
//                         `).join("")}
//                     </tr>
//                 `).join("")}
//             </tbody>
//         </table>
//     `;

//     $("#table-" + fieldname).html(html);
// }
// function load_child_table(fieldname, source_rows) {

//     let field = frappe.web_form.get_field(fieldname);

//     if (!field || !field.grid) return;

//     source_rows.forEach(row => {

//         field.grid.add_new_row();

//         let grid_rows = field.grid.grid_rows;
//         let last_row = grid_rows[grid_rows.length - 1];

//         last_row.doc.parameter = row.parameter || "";
//         last_row.doc.value = row.value || "";

//         last_row.refresh();
//     });
// }

// $(document).on("input", ".link-field", function () {

//     let value = $(this).val();
//     let doctype = $(this).data("doctype");
//     let field = $(this).attr("id");

//     if (value.length < 1) return;

//     // frappe.call({
//     //     method: "frappe.client.get_list",
//     //     args: {
//     //         doctype: doctype,
//     //         filters: [
//     //             ["name", "like", `%${value}%`]
//     //         ],
//     //         fields: ["name"],
//     //         limit_page_length: 10
//     //     },
//     frappe.call({
//     method: "frappe.client.get_list",
//     args: {
//         doctype: doctype,

//         // ✅ search by customer name (NOT ID)
//         filters: [
//             ["customer_name", "like", `%${value}%`]
//         ],

//         // ✅ fetch BOTH
//         fields: ["name", "customer_name"],

//         limit_page_length: 10
//     },
//         callback: function (r) {

//             let list = r.message || [];

//             // let html = list.map(d => `
//             //     <div class="link-item" 
//             //          data-field="${field}" 
//             //          data-value="${d.name}">
//             //         ${d.name}
//             //     </div>
//             // `).join("");
//             let html = list.map(d => `
//     <div class="link-item" 
//          data-field="${field}" 
//          data-value="${d.name}"              
//          data-label="${d.customer_name}">
//         ${d.customer_name} (${d.name})
//     </div>
// `).join("");

//             $("#suggest-" + field)
//                 .html(html)
//                 .show();
//         }
//     });
// });
// function bind_offer_autofill() {

//     const urlParams = new URLSearchParams(window.location.search);

//     // -------------------------
//     // DATE AUTO FILL
//     // -------------------------
//     const today = frappe.datetime.get_today();
//     $("#date").val(today);

//     // -------------------------
//     // IF ITEMS PASSED IN URL
//     // -------------------------
//     if (urlParams.has("items")) {

//         let items = JSON.parse(urlParams.get("items"));
//         let item = items[0];

//         // product autofill
//         set_product_name(item);

//         // amount + qty
//         // $("#offered_amount").val(urlParams.get("final_total"));
//         // $("#quantity").val(urlParams.get("quantity"));

//         // amount + qty
// if (!localStorage.getItem("selected_estimated_value")) {
//     $("#offered_amount").val(urlParams.get("final_total"));
// }

// $("#quantity").val(urlParams.get("quantity"));

//         // readonly product
//         $("#product").prop("disabled", true);

//         // fetch child tables
//         fetch_child_tables(item);

//         // approver
//         get_approver_from_product(item);

//         // offer no
//         generate_offer_no().then((offer_no) => {
//             g_offer_no = offer_no;
//             $("#offer_no").val(g_offer_no).prop("readonly", true);
//         });
//     }

//     // -------------------------
//     // CUSTOMER PREFIX FIX
//     // -------------------------
//     let input = $("#customer_name");

//     if (input.val() === "") {
//         input.val("M/s. ");
//     }

//     input.on("input", function () {
//         let v = $(this).val();
//         if (!v.startsWith("M/s. ")) {
//             $(this).val("M/s. " + v.replace("M/s.", "").trim());
//         }
//     });
// }

// $(document).on("click", ".link-item", function () {

//     let field = $(this).data("field");

//     let value = $(this).data("value");   // ✅ CUST-0001
//     let label = $(this).data("label");   // M/s. Excellminds

//     // show user-friendly name
//     $("#" + field).val(label);

//     // ✅ store real ID
//     window.selected_customer = value;
//     console.log("✅ Stored customer:", window.selected_customer)

//     $("#suggest-" + field).hide();

//     console.log("✅ Selected Customer:", value);
// });

// function get_table_data(fieldname, child_doctype) {

//     let rows = [];

//     $("#table-" + fieldname + " tbody tr").each(function () {

//         let inputs = $(this).find("input");

//         if (!inputs.length) return;

//         let row = {
//             doctype: child_doctype   // ✅ REQUIRED
//         };

//         if (fieldname === "site_condition") {
//             row.parameter = inputs.eq(0).val();
//             row.range = inputs.eq(1).val();
//             row.value = inputs.eq(2).val();
//         }

//         if (fieldname === "offer_design_basis" || fieldname === "offer_performance_parameter") {
//             row.parameter = inputs.eq(0).val();
//             row.value = inputs.eq(1).val();
//         }

//         if (row.parameter || row.value) {
//             rows.push(row);
//         }
//     });

//     return rows;
// }
// $(document).off("click", "#save-offer").on("click", "#save-offer", function () {
//     save_offer();
// });
// function save_offer() {

//     console.log("🔥 SAVE STARTED");

//     let doc = {
//         doctype: "Product Offer Details",

//         // CORE FIELDS
//         customer_name: $("#customer_name").val() || "",
//         product: $("#product_name").val() || "",
//         product_name: $("#product_name").val() || "",
//         offer_no: $("#offer_no").val() || "",
//         // 🔥 ADD THIS
//         layout_option: $("#layout_option").val() || "",

//         // 🔥 REQUIRED FIELDS (FIX YOUR ERROR)
//         salutation: $("#salutation").val() || "",
//         date: $("#date").val() || frappe.datetime.get_today(),
//       contact_name: $("#contact_name").val() || "",
//       offered_amount: parseFloat($("#offered_amount").val()) || 0
//     };

//     console.log("📦 FINAL DOC:", doc);

//     frappe.call({
//         method: "frappe.client.insert",
//         args: { doc },

//         callback: function (r) {

//             console.log("🔥 RESPONSE:", r);

//             if (r.exc) {
//                 console.error("❌ ERROR:", r);
//                 frappe.msgprint("❌ Save failed");
//                 return;
//             }

//             frappe.msgprint("✅ Saved Successfully");
//         }
//     });
// }
// =====================
// UTILS
// =====================
function badge(s) { return `<span class="badge-status" style="background:${s==='Converted'?'#22c55e':s==='Opportunity'?'#f59e0b':'#3b82f6'}">${s}</span>`; }
// function qualification_badge(q) { return `<span class="badge-status" style="background:${q==='Qualified'?'#22c55e':q==='Unqualified'?'#ef4444':'#94a3b8'}">${q || "N/A"}</span>`; }
function qualification_badge(q) {
    let color = "#94a3b8";

    if (q === "Qualified") color = "#22c55e";
    else if (q === "Unqualified") color = "#ef4444";
    else if (q === "Stale") color = "#f97316";  // 🔥 NEW

    return `<span class="badge-status" style="background:${color}">
                ${q || "N/A"}
            </span>`;
}
function load_counts() {
    frappe.call({ method: "frappe.client.get_count", args: { doctype: "Lead" }, callback: r => $(".lead-count").text(r.message || 0) });
    frappe.call({ method: "frappe.client.get_count", args: { doctype: "Product Offer Details" }, callback: r => $(".quote-count").text(r.message || 0) });
    frappe.call({ method: "frappe.client.get_count", args: { doctype: "Request for Quotation" }, callback: r => $(".rfq-count").text(r.message || 0) });
    frappe.call({ method: "frappe.client.get_count", args: { doctype: "Sales Order" }, callback: r => $(".order-count").text(r.message || 0) });

}

function load_user() {
    let user = frappe.session.user;
    frappe.call({
        method: "frappe.client.get",
        args: { doctype: "User", name: user },
        callback: function(r) {
            let u = r.message;
            let initial = (u.full_name || user).substring(0, 2).toUpperCase();
            $("#sideAvatar, #dashboardAvatar").text(initial);
            $("#sideUser, #dashboardUser, #newLeadUser").text(u.full_name || user);
        }
    });
}


function set_product_name(product) {

    // wait until field exists
    setTimeout(() => {

        if ($("#product").length) {

            $("#product").val(product);

            console.log("Product Set:", product);

        } else {
            console.error("Product field not found");
        }

    }, 300);
}

frappe.web_form.after_load = () => {

    console.log("Form Loaded ✅");

    // 🔥 WAIT until field is actually available
    let interval = setInterval(() => {

        let field = frappe.web_form.get_field("offer_no");

        if (field) {

            console.log("Offer No field detected ✅");

            // 👉 NOW call backend
            frappe.call({
                method: "rieco_crm.api.offer.generate_offer_no",
                callback: function (r) {

                    console.log("Backend Response:", r);

                    if (r.message) {

                        // ✅ SET VALUE
                        frappe.web_form.set_value("offer_no", r.message);

                        // ✅ FORCE UI UPDATE
                        field.refresh();

                        // ✅ MAKE READONLY
                        frappe.web_form.set_df_property("offer_no", "read_only", 1);

                        window.g_offer_no = r.message;

                        console.log("Offer No Set:", r.message);
                    }
                }
            });

            clearInterval(interval); // 🛑 stop loop
        }

    }, 300); // check every 300ms
};
// ✅ GLOBAL FUNCTION (place at top or bottom of file)
function set_offer_no_from_backend() {

    frappe.call({
        method: "rieco_crm.api.offer.generate_offer_no",
        callback: function (r) {

            console.log("Backend Response:", r);

            if (r.message) {

                // ✅ Set in HTML input (NOT frappe.web_form)
                $("#offer_no").val(r.message);

                // store globally
                g_offer_no = r.message;

                console.log("Offer No Set:", r.message);
            } else {
                console.error("No offer number returned");
            }
        }
    });
}



// function open_offer_form(product) {

//     // ✅ store product
//     localStorage.setItem("selected_product_for_offer", product);

//     localStorage.setItem("selected_estimated_value", estimated_value);

//     // redirect
//     window.location.href = "/create-offer"; // your route
// }

function open_offer_form(product, customer, estimated_value) {

    console.log("🚀 SENDING:", {
        product,
        customer,
        estimated_value
    });

    localStorage.setItem("selected_product_for_offer", product);
    localStorage.setItem("selected_customer_for_offer", customer);
    localStorage.setItem("selected_estimated_value", estimated_value);

    window.location.href = "/create-offer";
}






// =====================
// CUSTOMER CLEANER
// =====================
function clean_customer_name(name) {

    if (!name) return "";

    return name
        .replace(/^M\/s\.\s*/i, "")
        .replace(/^M\/s\s*/i, "")
        .trim();
}


// =====================
// NAV CLICK
// =====================
$(document).ready(function () {

    $(document).off("click", ".nav-item[data-view='orders-form']")
        .on("click", ".nav-item[data-view='orders-form']", function (e) {

            e.preventDefault();
            e.stopPropagation();

            console.log("✅ New Order Booking clicked");

            load_new_order_booking();
        });

});


// // =====================
// // LOAD FORM UI
// // =====================
// function load_new_order_booking() {

//     $("#dynamic-content").html(`

//         <div class="page" id="page-order-detail">

//             <div class="card">

//                 <div class="card-header">
//                     <div class="card-title">New Order Booking</div>
//                     <span class="badge badge-gray">Sales Order</span>
//                 </div>

//                 <div class="card-body">

//                     <div class="form-grid">

//                         <!-- PRODUCT OFFER -->
//                         <div class="form-group">
//                             <div class="form-label">Linked Product Offer *</div>
//                             <select id="order-product-offer" class="custom-input">
//                                 <option value="">-- Select Product Offer --</option>
//                             </select>
//                         </div>

//                         <!-- CUSTOMER -->
//                         <div class="form-group">
//                             <div class="form-label">Customer Name</div>
//                             <input id="order-customer" class="custom-input" readonly />
//                         </div>

//                         <!-- PO NUMBER -->
//                         <div class="form-group">
//                             <div class="form-label">Customer PO Number *</div>
//                             <input id="order-po" class="custom-input" />
//                         </div>

//                         <!-- PO DATE -->
//                         <div class="form-group">
//                             <div class="form-label">Customer PO Date *</div>
//                             <input type="date" id="order-date" class="custom-input" />
//                         </div>

//                         <!-- VALUE -->
//                         <div class="form-group">
//                             <div class="form-label">PO Value</div>
//                             <input type="number" id="order-value" class="custom-input" />
//                         </div>

//                         <!-- DELIVERY -->
//                         <div class="form-group">
//                             <div class="form-label">Delivery (months)</div>
//                             <input type="number" id="order-delivery" class="custom-input" />
//                         </div>

//                         <!-- PAYMENT -->
//                         <div class="form-group">
//                             <div class="form-label">Payment Terms</div>
//                             <select id="order-payment" class="custom-input">
//                                 <option>30% advance + milestones</option>
//                                 <option>20% advance + 80% on delivery</option>
//                                 <option>Letter of Credit</option>
//                             </select>
//                         </div>

//                         <!-- SPECIAL -->
//                         <div class="form-group">
//                             <div class="form-label">Special Conditions</div>
//                             <input id="order-special" class="custom-input" />
//                         </div>

//                         <!-- DEVIATION -->
//                         <div class="form-group full">
//                             <div class="form-label">Deviations</div>
//                             <textarea id="order-deviation" class="custom-input"></textarea>
//                         </div>

//                     </div>

//                     <!-- ACTIONS -->
//                     <div class="form-actions">

//                         <button class="btn btn-primary" id="submit-order">
//                             Submit Order
//                         </button>

//                         <button class="btn" onclick="load_view('orders')">
//                             Cancel
//                         </button>

//                     </div>

//                     <div id="order-saved-msg"
//                         class="alert alert-success"
//                         style="display:none;margin-top:15px">
//                         ✔ Order Submitted Successfully
//                     </div>

//                 </div>
//             </div>
//         </div>
//     `);

//     load_product_offer_dropdown();
//     bind_order_events();
// }


// // =====================
// // PRODUCT OFFER DROPDOWN
// // =====================
// function load_product_offer_dropdown() {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Product Offer Details",
//             fields: ["name", "customer_name", "product_name", "offered_amount"],
//             filters: { workflow_state: "Approved" },
//             limit_page_length: 100,
//             ignore_permissions: 1
//         },
//         callback: function (r) {

//             let list = r.message || [];
//             let html = `<option value="">-- Select Product Offer --</option>`;

//             list.forEach(o => {

//                 html += `
//                     <option value="${o.name}"
//                         data-customer="${o.customer_name || ''}"
//                         data-product="${o.product_name || ''}"
//                         data-value="${parseFloat(o.offered_amount) || 0}">
//                         ${o.name} - ${o.customer_name || ''} - ₹${o.offered_amount || 0}
//                     </option>
//                 `;
//             });

//             $("#order-product-offer").html(html);
//         }
//     });
// }


// // =====================
// // EVENTS
// // =====================
// function bind_order_events() {

//     // PRODUCT OFFER SELECT
//     $(document).off("change", "#order-product-offer")
//         .on("change", "#order-product-offer", function () {

//             let opt = $(this).find(":selected");

//             let rawCustomer = opt.data("customer") || "";

//             // UI DISPLAY (KEEP M/s.)
//             $("#order-customer").val(rawCustomer);

//             // CLEAN VALUE FOR SAVE
//             window.selected_customer_clean = clean_customer_name(rawCustomer);

//             window.selected_product = opt.data("product");
//             $("#order-value").val(parseFloat(opt.data("value")) || 0);
//         });


//     // SUBMIT ORDER
//     $(document).off("click", "#submit-order")
//         .on("click", "#submit-order", function () {

//             let doc = {
//                 doctype: "Sales Order",

//                 transaction_date: $("#order-date").val(),

//                 items: [{
//                     item_code: window.selected_product,
//                     qty: 1,
//                     rate: parseFloat($("#order-value").val()) || 0,
//                     delivery_date: frappe.datetime.add_months(
//                         $("#order-date").val(),
//                         parseInt($("#order-delivery").val()) || 0
//                     )
//                 }],

//                 custom_product_offer: $("#order-product-offer").val(),
//                 po_no: $("#order-po").val(),
//                 delivery_months: $("#order-delivery").val(),
//                 payment_terms: $("#order-payment").val(),
//                 special_conditions: $("#order-special").val(),
//                 deviation: $("#order-deviation").val()
//             };

//             get_customer_id_and_submit(doc);
//         });
// }


// // =====================
// // CUSTOMER RESOLUTION
// // =====================
// function get_customer_id_and_submit(doc) {

//     // CASE 1: from Product Offer (FAST PATH)
//     if (window.selected_customer_clean) {

//         doc.customer = window.selected_customer_clean;
//         insert_order(doc);
//         return;
//     }

//     // CASE 2: manual typed customer
//     let typed = clean_customer_name($("#order-customer").val());

//     if (!typed) {
//         frappe.msgprint("Please enter Customer");
//         return;
//     }

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Customer",
//             fields: ["name", "customer_name"],
//             limit_page_length: 200
//         },
//         callback: function (r) {

//             let found = (r.message || []).find(c =>
//                 clean_customer_name(c.customer_name)
//                     .toLowerCase()
//                     .includes(typed.toLowerCase())
//             );

//             if (found) {

//                 doc.customer = found.name;
//                 insert_order(doc);

//             } else {
//                 frappe.msgprint("❌ Customer not found. Please select from list.");
//             }
//         }
//     });
// }


// // =====================
// // INSERT SALES ORDER
// // =====================
// function insert_order(doc) {

//     console.log("🚀 FINAL DOC:", doc);

//     frappe.call({
//         method: "frappe.client.insert",
//         args: { doc },
//         callback: function () {

//             $("#order-saved-msg").show();

//             setTimeout(() => {
//                 load_view("orders");
//             }, 1200);
//         }
//     });
// }











// // ===============================
// // CLICK HANDLER
// // ===============================
// document.addEventListener("click", function (e) {

//     const target = e.target.closest(".nav-item[data-view='funnel']");
//     if (!target) return;

//     e.preventDefault();
//     e.stopPropagation();
//     e.stopImmediatePropagation();

//     load_funnel_page();
// });


// // ===============================
// // LOAD PAGE
// // ===============================
// function load_funnel_page() {

//     const container = document.querySelector("#dynamic-content");
//     container.innerHTML = `<div style="padding:20px">Loading analytics...</div>`;

//     function safeCall(args) {
//         return new Promise((resolve) => {
//             frappe.call({
//                 method: args.method,
//                 args: args.args,
//                 callback: r => resolve(r.message || []),
//                 error: err => {
//                     console.error("API failed:", args.method, err);
//                     resolve([]);
//                 }
//             });
//         });
//     }

//     Promise.all([

//         // ✅ FIXED: added lead
//         safeCall({
//             method: "frappe.client.get_list",
//             args: {
//                 doctype: "Lead",
//                 fields: ["name", "creation", "status", "industry","qualification_status", "source"],
//                 limit_page_length: 100
//             }
//         }),

//         // ✅ FIXED: added lead
//         safeCall({
//     method: "frappe.client.get_list",
//     args: {
//         doctype: "Customer RFQ",
//         fields: ["name", "creation", "status", "lead"],
//         limit_page_length: 100
//     }
// }),
//         // ✅ FIXED: added rfq
//        safeCall({
//     method: "frappe.client.get_list",
//     args: {
//         doctype: "Product Offer Details",
//         fields: [
//             "name",
//             "creation",
//             "workflow_state",
//             "customer_name"
//         ],
//         limit_page_length: 100
//     }
// }),
//         safeCall({
//     method: "frappe.client.get_list",
//     args: {
//         doctype: "Sales Order",
//         fields: ["name", "creation", "status", "amended_from"], // ✅ SAFE
//         limit_page_length: 100
//     }
// })

//     ]).then(([leads, rfqs, offers, orders]) => {

//         const analytics = process_data(leads, rfqs, offers, orders);

//         render_page(container, {
//             ...analytics,
//             _raw: { leads, rfqs, offers, orders }
//         });

//     }).catch(err => {
//         console.error(err);
//         container.innerHTML = `<div style="color:red;padding:20px">Dashboard failed</div>`;
//     });
// }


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


// // ===============================
// // HELPERS
// // ===============================
// function daysBetween(d1, d2) {
//     if (!d1 || !d2) return 0;
//     return Math.max(0, (new Date(d2) - new Date(d1)) / (1000 * 60 * 60 * 24));
// }


// // ===============================
// // TURNAROUND CALC
// // ===============================
// function calculate_turnaround(leads, rfqs, offers, orders) {

//     let lead_rfq = [];
//     let rfq_offer = [];
//     let offer_order = [];

//     // (optional) lifecycle tracking using modified
//     let rfq_lifecycle = [];
//     let offer_lifecycle = [];
//     let order_lifecycle = [];

//     leads.forEach(l => {

//         let leadRfqs = rfqs.filter(r => r.lead === l.name);

//         leadRfqs.forEach(rfq => {

//             // =========================
//             // Lead → RFQ (business flow)
//             // =========================
//             lead_rfq.push(daysBetween(l.creation, rfq.creation));

//             // =========================
//             // RFQ → Offer
//             // =========================
//             let rfqOffers = offers.filter(o => o.rfq === rfq.name);

//             rfqOffers.forEach(offer => {

//                 rfq_offer.push(daysBetween(rfq.creation, offer.creation));

//                 // =========================
//                 // Offer → Order
//                 // =========================
//                 let relatedOrders = orders.filter(o =>
//                     o.amended_from === offer.name
//                 );

//                 relatedOrders.forEach(order => {

//                     offer_order.push(
//                         daysBetween(offer.creation, order.creation)
//                     );

//                     // optional lifecycle (order editing time)
//                     order_lifecycle.push(
//                         daysBetween(order.creation, order.modified)
//                     );
//                 });

//                 // optional lifecycle (offer editing time)
//                 offer_lifecycle.push(
//                     daysBetween(offer.creation, offer.modified)
//                 );
//             });

//             // optional lifecycle (RFQ editing time)
//             rfq_lifecycle.push(
//                 daysBetween(rfq.creation, rfq.modified)
//             );
//         });
//     });

//     const avg = arr =>
//         arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

//     let s1 = avg(lead_rfq);
//     let s2 = avg(rfq_offer);
//     let s3 = avg(offer_order);

//     return {
//         stages: [
//             { label: "Lead → RFQ", value: +s1.toFixed(1) },
//             { label: "RFQ → Offer", value: +s2.toFixed(1) },
//             { label: "Offer → Order", value: +s3.toFixed(1) }
//         ],

//         total: +(s1 + s2 + s3).toFixed(1),

//         // optional insights (NOT used in funnel)
//         lifecycle: {
//             rfq_avg_edit_days: +avg(rfq_lifecycle).toFixed(1),
//             offer_avg_edit_days: +avg(offer_lifecycle).toFixed(1),
//             order_avg_edit_days: +avg(order_lifecycle).toFixed(1)
//         }
//     };
// }

// // ===============================
// // TURNAROUND UI (FINAL)
// // ===============================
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

// function bar(label, value, text, color) {

//     value = isNaN(value) ? 0 : value;
//     value = Math.min(Math.max(value, 0), 100);

//     return `
//     <div style="margin-bottom:14px;display:flex;align-items:center;gap:10px">

//         <div style="width:140px;font-weight:600">
//             ${label}
//         </div>

//         <div style="flex:1;background:#eee;height:28px;border-radius:8px;overflow:hidden">
//             <div style="
//                 width:${value}%;
//                 background:${color};
//                 height:100%;
//                 display:flex;
//                 align-items:center;
//                 justify-content:flex-end;
//                 padding-right:8px;
//                 color:#fff;
//                 font-weight:600;
//                 border-radius:8px;">
//                 ${value.toFixed(0)}%
//             </div>
//         </div>

//         <div style="width:60px;text-align:right">
//             ${text}
//         </div>

//     </div>`;
// }
// function vbar(label, value, height, color) {

//     let safeHeight = Math.max(height || 0, 40);

//     return `
//     <div style="min-width:80px;text-align:center">

//         <div style="font-weight:700;margin-bottom:4px">
//             ${value}
//         </div>

//         <div style="
//             height:${safeHeight}px;
//             width:80px;
//             margin:0 auto;
//             border-radius:8px;
//             background:${color};
//         "></div>

//         <div style="font-size:12px;margin-top:6px">
//             ${label}
//         </div>

//     </div>`;
// }



// // ===============================
// // RENDER PAGE (FINAL FIX)
// // ===============================
// function render_page(container, a) {

//     try {

//         if (!a || !a._raw) {
//             container.innerHTML = "<div style='padding:20px'>No data available</div>";
//             return;
//         }

//         const { leads = [], rfqs = [], offers = [], orders = [] } = a._raw;
        

//        let t = calculate_turnaround(leads, rfqs, offers, orders) || { stages: [], total: 0 };

//         // ---------------- FUNNEL %
//         let lead_to_rfq = a.leads ? ((a.rfq / a.leads) * 100).toFixed(1) : "0";
//         let rfq_to_offer = a.rfq ? ((a.offers / a.rfq) * 100).toFixed(1) : "0";
//         let offer_to_order = a.offers ? ((a.orders / a.offers) * 100).toFixed(1) : "0";

//         // ---------------- INDUSTRY
//         let industry_html = "";
//         // Object.keys(a.industry || {}).forEach(ind => {

//         //     let d = a.industry[ind] || { total: 0, won: 0 };
//         //     let rate = d.total ? (d.won / d.total) * 100 : 0;
//         //     rate = Math.min(Math.max(rate, 0), 100);

//         //     industry_html += bar(ind, rate, `${rate.toFixed(0)}%`, "#3B6D11");
//         // });
//         let total_leads = a.leads || 0;

// Object.keys(a.industry || {}).forEach(ind => {

//     let d = a.industry[ind] || { total: 0 };

//     let percent = total_leads ? (d.total / total_leads) * 100 : 0;

//     industry_html += bar(
//         ind,
//         percent,
//         `${d.total} (${percent.toFixed(0)}%)`,
//         "#3B6D11"
//     );
// });

//         // ---------------- SOURCE TABLE
//         let source_rows = "";
//         Object.keys(a.source || {}).forEach(s => {

//             let d = a.source[s] || { leads: 0, offers: 0, won: 0 };
//             let conv = d.leads ? ((d.won / d.leads) * 100).toFixed(0) : 0;

//             source_rows += `
//             <tr>
//                 <td>${s}</td>
//                 <td>${d.leads}</td>
//                 <td>${d.offers}</td>
//                 <td>${d.won}</td>
//                 <td><b>${conv}%</b></td>
//             </tr>`;
//         });

//         // ---------------- LOSS
//         let loss_html = "";
//         Object.keys(a.loss || {}).forEach(l => {
//             let val = a.loss[l] || 0;
//             loss_html += bar(l, val * 5, val, "#E24B4A");
//         });

//         // ---------------- FINAL UI
//         container.innerHTML = `
// <div class="page">

//     <!-- ROW 1 -->
//     <div style="display:flex; gap:16px; margin-bottom:16px;">

//         <!-- TURNAROUND -->
//         <div style="flex:1">
//             ${render_turnaround_card(t.stages)}
//         </div>

//         <!-- INDUSTRY -->
//         <div style="flex:1">
//             <div class="card">
//                 <div class="card-header">
//                     <div class="card-title">Win Rate by Industry</div>
//                 </div>
//                 <div class="card-body">
//                     ${industry_html || "<div>No data</div>"}
//                 </div>
//             </div>
//         </div>

//     </div>

//     <!-- FUNNEL -->
//     <div class="card" style="margin-bottom:16px;">
//         <div class="card-header">
//             <div class="card-title">Conversion Funnel</div>
//         </div>

//         <div class="card-body">
//             <div style="display:flex; gap:8px; align-items:flex-end; justify-content:space-between;">

//                 ${vbar("Leads", a.leads || 0, 150, "#185FA5")}
//                 ${vbar("Qualified", a.qualified || 0, 130, "#378ADD")}
//                 ${vbar("RFQ", a.rfq || 0, 110, "#6C8CD5")}
//                 ${vbar("RFQ Accepted", a.rfq_accepted || 0, 90, "#3B6D11")}
//                 ${vbar("Offers", a.offers || 0, 70, "#639922")}
//                 ${vbar("Orders", a.orders || 0, 50, "#EF9F27")}
//                 ${vbar("Lost", a.lost || 0, 60, "#E24B4A")}

//             </div>

//             <div style="margin-top:10px;font-size:12px">
//                 Lead → RFQ: <b>${lead_to_rfq}%</b> |
//                 RFQ → Offer: <b>${rfq_to_offer}%</b> |
//                 Offer → Order: <b>${offer_to_order}%</b>
//             </div>
//         </div>
//     </div>

//     <!-- ROW 3 -->
//     <div style="display:flex; gap:16px;">

//         <!-- SOURCE -->
//         <div style="flex:1">
//             <div class="card">
//                 <div class="card-header">
//                     <div class="card-title">Lead Source Performance</div>
//                 </div>
//                 <div class="card-body">
//                     <table style="width:100%">
//                         <thead>
//                             <tr>
//                                 <th>Source</th>
//                                 <th>Leads</th>
//                                 <th>Offers</th>
//                                 <th>Won</th>
//                                 <th>Conv %</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             ${source_rows || "<tr><td colspan='5'>No data</td></tr>"}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>
//         </div>

//         <!-- LOSS -->
//         <div style="flex:1">
//             <div class="card">
//                 <div class="card-header">
//                     <div class="card-title">Loss Reason Analysis</div>
//                 </div>
//                 <div class="card-body">
//                     ${loss_html || "<div>No data</div>"}
//                 </div>
//             </div>
//         </div>

//     </div>

// </div>
// `;

//     } catch (err) {

//         console.error("RENDER ERROR:", err);

//         container.innerHTML = `
//         <div style="color:red;padding:20px">
//             Dashboard crashed. Check console.
//         </div>`;
//     }
// }




















// $(document).off("click", ".nav-item[data-view='orders']")
// .on("click", ".nav-item[data-view='orders']", function (e) {
//     e.preventDefault();
//     e.stopPropagation();
//     load_order_register_page();
// });


// function load_order_register_page() {

//     $("#dynamic-content").html(`
//         <div class="page" id="page-orders">

//             <div id="orders-stats"></div>

//             <div class="alert alert-info" style="margin-bottom:16px">
//                 <span>ℹ</span>
//                 <span><strong>Phase 1 Note:</strong> SAP integration is manual.</span>
//             </div>

//             <div id="orders-container"></div>

//         </div>
//     `);

//     load_orders_data();
// }

// function load_orders_data() {

//     frappe.call({
//         method: "frappe.client.get_list",
//         args: {
//             doctype: "Sales Order",
//             fields: [
//                 "name",
//                 "customer",
//                 "transaction_date",
//                 "grand_total",
//                 "status"
//             ],
//             order_by: "creation desc",
//             limit_page_length: 50
//         },
//         callback: function (r) {

//             let orders = r.message || [];

//             render_order_stats(orders);
//             render_order_cards(orders);
//         }
//     });
// }

// function render_order_stats(orders) {

//     let mtd_total = 0;
//     let confirmed = 0;
//     let pending = 0;

//     let current_month = frappe.datetime.get_today().slice(0, 7);

//     orders.forEach(o => {

//         if (o.transaction_date && o.transaction_date.startsWith(current_month)) {
//             mtd_total += o.grand_total || 0;
//         }

//         if (o.status === "To Deliver and Bill" || o.status === "Completed") {
//             confirmed++;
//         }

//         if (o.status === "Draft" || o.status === "To Approve") {
//             pending++;
//         }
//     });

//     let html = `
//         <div class="stats-grid stats-grid-3" style="margin-bottom:20px">

//             <div class="stat-card green">
//                 <div class="stat-label">Orders Booked (MTD)</div>
//                 <div class="stat-value">₹${format_currency(mtd_total)}</div>
//                 <div class="stat-sub">${confirmed} confirmed</div>
//             </div>

//             <div class="stat-card amber">
//                 <div class="stat-label">Pending Approvals</div>
//                 <div class="stat-value">${pending}</div>
//                 <div class="stat-sub">Needs action</div>
//             </div>

//             <div class="stat-card red">
//                 <div class="stat-label">SAP Sync Pending</div>
//                 <div class="stat-value">--</div>
//                 <div class="stat-sub">Custom logic</div>
//             </div>

//         </div>
//     `;

//     $("#orders-stats").html(html);
// }


// function render_order_cards(orders) {

//     let html = "";

//     if (!orders.length) {
//         html = `<div style="padding:10px;color:#999">No records found</div>`;
//         $("#orders-container").html(html);
//         return;
//     }

//     orders.forEach(o => {

//         let badge = "badge-gray";
//         let label = o.status || "Draft";

//         if (o.status === "Confirmed" || o.status === "Approved") {
//             badge = "badge-green";
//             label = "Confirmed ✔";
//         } else if (o.status === "Pending") {
//             badge = "badge-amber";
//         }

//         html += `
//             <div class="order-card" style="padding:14px; margin-bottom:10px; border:1px solid #eee; border-radius:10px; background:#fff;">

//                 <!-- TOP ROW -->
//                 <div style="display:flex; justify-content:space-between; align-items:center;">

//                     <div>
//                         <div style="font-weight:600; font-size:14px;">
//                             ${o.name} · ${o.customer || "-"}
//                         </div>

//                         <div style="font-size:12px; color:#666; margin-top:3px;">
//                             Customer PO: ${o.po_no || o.customer_po || "-"} |
//                             PO Date: ${o.transaction_date || o.po_date || "-"} |
//                             Sales Eng: ${o.sales_engineer || "-"}
//                         </div>
//                     </div>

//                     <div style="text-align:right;">
//                         <div style="font-weight:600; color:#111;">
//                             ₹${format_currency(o.grand_total || o.total || 0)}
//                         </div>

//                         <span class="badge ${badge}" style="margin-top:5px; display:inline-block;">
//                             ${label}
//                         </span>
//                     </div>

//                 </div>

//                 <!-- MIDDLE GRID ROW (UPDATED AS PER YOUR FORM) -->
//                 <div style="
//                     display:grid;
//                     grid-template-columns: 1.5fr 1fr 1fr 1.5fr 1fr;
//                     gap:10px;
//                     margin-top:12px;
//                     font-size:12px;
//                     color:#444;
//                     border-top:1px solid #f0f0f0;
//                     padding-top:10px;
//                 ">

//                     <!-- PRODUCT NAME -->
//                     <div>
//                         <div style="color:#888;">Product</div>
//                         <div><b>${o.product_name || o.items?.[0]?.item_name || o.items?.[0]?.item_code || "-"}</b></div>
//                     </div>

//                     <!-- DELIVERY -->
//                     <div>
//                         <div style="color:#888;">Delivery</div>
//                         <div>${o.delivery_months ? o.delivery_months + " month(s)" : o.delivery_time || "-"}</div>
//                     </div>

//                     <!-- PAYMENT TERMS -->
//                     <div>
//                         <div style="color:#888;">Payment Terms</div>
//                         <div>${o.payment_terms || "-"}</div>
//                     </div>

//                     <!-- LINKED PRODUCT OFFER -->
//                     <div>
//                         <div style="color:#888;">Product Offer</div>
//                         <div>${o.custom_product_offer || o.linked_quote || "-"}</div>
//                     </div>

//                     <!-- SAP ORDER -->
//                     <div>
//                         <div style="color:#888;">SAP Order</div>
//                         <div>
//                             ${o.sap_order
//                                 ? `<span style="color:green;">${o.sap_order} ✔</span>`
//                                 : "-"
//                             }
//                         </div>
//                     </div>

//                 </div>

//             </div>
//         `;
//     });

//     $("#orders-container").html(html);
// }

// function format_currency(num) {
//     return (num || 0).toLocaleString("en-IN");
// }



// // =====================
// // NEW ENQUIRY PAGE
// // =====================

// function load_new_enquiry_page() {

//     // GUARD
//     if ($("#save_enquiry_btn").length > 0) {
//         return;
//     }

//     $("#dynamic-content").html(`

//         <div class="top-header">
//             <div>
//                 <span class="page-title">Create New Enquiry</span>
//                 <span class="fy-tag">FY 2025-26</span>
//             </div>

//             <div class="user-profile">
//                 <span class="avatar">U</span>
//                 <span class="user-text">${frappe.session.user}</span>
//             </div>
//         </div>

//         <div class="form-wrapper">

//             <div class="form-card">

//                 <div class="card-header">
//                     <span>Enquiry Information</span>
//                 </div>

//                 <div class="form-grid">

//                     <!-- CUSTOMER -->
//                     <div class="field-grp">
//                         <label>Customer Name *</label>
//                         <input type="text" id="lead_name" class="custom-input">
//                     </div>

//                     <!-- COMPANY -->
//                     <div class="field-grp">
//                         <label>Company Name *</label>
//                         <input type="text" id="company_name" class="custom-input">
//                     </div>

//                     <!-- MOBILE -->
//                     <div class="field-grp">
//                         <label>Contact Number *</label>
//                         <input type="text" id="mobile_no" class="custom-input">
//                     </div>

//                     <!-- EMAIL -->
//                     <div class="field-grp">
//                         <label>Email ID *</label>
//                         <input type="email" id="email_id" class="custom-input">
//                     </div>

//                     <!-- LEAD TYPE -->
//                     <div class="field-grp">
//                         <label>Lead Type *</label>

//                         <select id="custom_lead_type" class="custom-input">

//                             <option value="">Select</option>

//                             <option value="Marketing Generated Lead">
//                                 Marketing Generated Lead
//                             </option>

//                             <option value="Sales Generated Lead">
//                                 Sales Generated Lead
//                             </option>

//                         </select>
//                     </div>

//                     <!-- TERRITORY -->
//                     <div class="field-grp">
//                         <label>Territory *</label>

//                         <select id="territory" class="custom-input">
//                             <option value="">Loading...</option>
//                         </select>
//                     </div>

//                     <!-- SOURCE -->
//                     <div class="field-grp">
//                         <label>Lead Source *</label>

//                         <select id="source" class="custom-input">
//                             <option value="">Loading...</option>
//                         </select>
//                     </div>

//                     <!-- SALES PERSON -->
//                     <div class="field-grp" id="lead_owner_wrapper" style="display:none;">

//                         <label>Assigned Sales Person</label>

//                         <select id="lead_owner" class="custom-input">
//                             <option value="">Select Sales Person</option>
//                         </select>

//                     </div>

//                     <!-- REGIONAL MANAGER -->
//                     <div class="field-grp">
//                         <div id="rm_wrapper"></div>
//                     </div>

//                     <!-- STATUS -->
//                     <div class="field-grp">
//                         <label>Status</label>

//                         <input
//                             type="text"
//                             value="Lead"
//                             class="custom-input"
//                             readonly
//                         >
//                     </div>

//                 </div>

//                 <!-- REQUIREMENT -->
//                 <div class="full-width">

//                     <div class="field-grp">

//                         <label>Product / Requirement *</label>

//                         <textarea
//                             id="notes"
//                             rows="5"
//                             class="custom-input"
//                         ></textarea>

//                     </div>

//                 </div>

//                 <!-- ACTIONS -->
//                 <div class="form-actions">

//                     <button
//                         type="button"
//                         class="btn-onerieco-primary"
//                         id="save_enquiry_btn"
//                     >
//                         Save Enquiry
//                     </button>

//                     <button
//                         type="button"
//                         class="btn-onerieco-outline"
//                         id="reset_enquiry_btn"
//                     >
//                         Reset
//                     </button>

//                 </div>

//             </div>

//         </div>

//     `);

//     // =====================
//     // INIT CONTROLS
//     // =====================

//     window.rm_control = null;
//     window.reporting_manager_control = null;

//     load_territories();
//     load_lead_sources();
//     load_sales_users();
//     init_regional_manager_link();
//     apply_role_defaults();


//     // =====================
//     // SAVE BUTTON EVENT
//     // =====================

//     $("#save_enquiry_btn").off("click").on("click", function (e) {

//         e.preventDefault();
//         e.stopPropagation();

//         console.log("SAVE BUTTON CLICKED");

//         let regional_manager = "";

//         if (window.rm_control) {
//             regional_manager = window.rm_control.get_value() || "";
//         }

//         let doc = {

//             doctype: "Lead",

//             lead_name: $.trim($("#lead_name").val()),

//             company_name: $.trim($("#company_name").val()),

//             mobile_no: $.trim($("#mobile_no").val()),

//             email_id: $.trim($("#email_id").val()),

//             custom_lead_type: $("#custom_lead_type").val(),

//             territory: $("#territory").val(),

//             source: $("#source").val(),

//             custom_regional_manager: regional_manager,

//             status: "Lead"
//         };

//         // REQUIREMENT
//         let notes = $.trim($("#notes").val());

//         if (notes) {
//             doc.custom_requirement = notes;
//         }

//         // SALES PERSON
//         let lead_owner = $("#lead_owner").val();

//         if (lead_owner) {
//             doc.lead_owner = lead_owner;
//         }

//         console.log("FINAL DOC => ", doc);

//         // VALIDATION
//         try {

//             validate_enquiry(doc);

//         } catch (err) {

//             frappe.msgprint({
//                 title: "Validation Error",
//                 indicator: "red",
//                 message: err.message
//             });

//             return;
//         }

//         // BUTTON LOADING
//         $("#save_enquiry_btn")
//             .prop("disabled", true)
//             .html("Saving...");

//         // INSERT LEAD
//         frappe.call({

//             method: "frappe.client.insert",

//             args: {
//                 doc: doc
//             },

//             freeze: true,
//             freeze_message: "Creating Lead...",

//             callback: function (r) {

//                 console.log("SUCCESS => ", r);

//                 $("#save_enquiry_btn")
//                     .prop("disabled", false)
//                     .html("Save Enquiry");

//                 if (r.message) {

//                     frappe.show_alert({
//                         message: "Lead Created Successfully",
//                         indicator: "green"
//                     });

//                     frappe.set_route(
//                         "Form",
//                         "Lead",
//                         r.message.name
//                     );
//                 }
//             },

//             error: function (err) {

//                 console.error("INSERT ERROR => ", err);

//                 $("#save_enquiry_btn")
//                     .prop("disabled", false)
//                     .html("Save Enquiry");

//                 frappe.msgprint({
//                     title: "Server Error",
//                     indicator: "red",
//                     message: "Failed to create Lead"
//                 });
//             }
//         });

//     });

// }


// // =====================
// // ROLE DEFAULTS
// // =====================

// function apply_role_defaults() {

//     frappe.call({

//         method: "frappe.core.doctype.user.user.get_roles",

//         args: {
//             uid: frappe.session.user
//         },

//         callback: function(r) {

//             var roles = r.message || [];

//             // ADMIN
//             if (
//                 roles.includes("Administrator") ||
//                 roles.includes("System Manager")
//             ) {

//                 $("#custom_lead_type").html(
//                     '<option value="">Select</option>' +
//                     '<option value="Marketing Generated Lead">Marketing Generated Lead</option>' +
//                     '<option value="Sales Generated Lead">Sales Generated Lead</option>'
//                 );

//                 $("#lead_owner_wrapper").show();

//                 return;
//             }

//             // REGIONAL MANAGER
//             if (roles.includes("Regional Manager")) {

//                 $("#custom_lead_type").html(
//                     '<option value="Marketing Generated Lead">Marketing Generated Lead</option>'
//                 );

//                 $("#custom_lead_type")
//                     .val("Marketing Generated Lead")
//                     .prop("disabled", true);

//                 $("#lead_owner_wrapper").show();

//                 return;
//             }

//             // MARKETING MANAGER
//             if (roles.includes("Marketing Manager")) {

//                 $("#custom_lead_type").html(
//                     '<option value="Marketing Generated Lead">Marketing Generated Lead</option>'
//                 );

//                 $("#custom_lead_type")
//                     .val("Marketing Generated Lead")
//                     .prop("disabled", true);

//                 $("#lead_owner_wrapper").hide();

//                 $("#lead_owner").val("");

//                 return;
//             }

//             // SALES PERSON
//             if (
//                 roles.includes("Sales Person") ||
//                 roles.includes("Sales Engineer")
//             ) {

//                 $("#custom_lead_type").html(
//                     '<option value="Sales Generated Lead">Sales Generated Lead</option>'
//                 );

//                 $("#custom_lead_type")
//                     .val("Sales Generated Lead")
//                     .prop("disabled", true);

//                 $("#lead_owner_wrapper").hide();

//                 $("#lead_owner").val("");

//                 return;
//             }
//         }
//     });
// }


// // =====================
// // LOAD TERRITORIES
// // =====================

// function load_territories() {

//     frappe.call({

//         method: "frappe.client.get_list",

//         args: {
//             doctype: "Territory",
//             fields: ["name"],
//             limit_page_length: 500
//         },

//         callback: function(r) {

//             let html =
//                 '<option value="">Select Territory</option>';

//             (r.message || []).forEach(function(row) {

//                 html +=
//                     `<option value="${row.name}">
//                         ${row.name}
//                     </option>`;
//             });

//             $("#territory").html(html);
//         }
//     });
// }


// // =====================
// // LOAD LEAD SOURCES
// // =====================

// function load_lead_sources() {

//     frappe.call({

//         method: "frappe.client.get_list",

//         args: {
//             doctype: "Lead Source",
//             fields: ["name"],
//             limit_page_length: 500
//         },

//         callback: function(r) {

//             let html =
//                 '<option value="">Select Source</option>';

//             (r.message || []).forEach(function(row) {

//                 html +=
//                     `<option value="${row.name}">
//                         ${row.name}
//                     </option>`;
//             });

//             $("#source").html(html);
//         }
//     });
// }


// // =====================
// // LOAD SALES USERS
// // =====================

// function load_sales_users() {

//     frappe.call({

//         method: "rieco_crm.api.lead.get_sales_users",

//         callback: function(r) {

//             let html =
//                 '<option value="">Select Sales Person</option>';

//             (r.message || []).forEach(function(user) {

//                 html +=
//                     `<option value="${user.name}">
//                         ${user.full_name}
//                     </option>`;
//             });

//             $("#lead_owner").html(html);
//         }
//     });
// }


// // =====================
// // REGIONAL MANAGER LINK
// // =====================

// function init_regional_manager_link() {

//     let wrapper = $("#rm_wrapper");

//     wrapper.empty();

//     window.rm_control = frappe.ui.form.make_control({

//         parent: wrapper[0],

//         df: {

//             fieldtype: "Link",

//             fieldname: "custom_regional_manager",

//             label: "Regional Manager",

//             options: "User",

//             get_query: function() {

//                 return {
//                     query: "rieco_crm.api.lead.get_regional_managers",

//                     filters: {
//                         territory: $("#territory").val()
//                     }
//                 };
//             }
//         },

//         render_input: true
//     });

//     window.rm_control.refresh();
// }


// // =====================
// // TERRITORY CHANGE
// // =====================

// $(document).off("change", "#territory");

// $(document).on("change", "#territory", function() {

//     if (window.rm_control) {

//         window.rm_control.set_value("");

//         window.rm_control.refresh();
//     }
// });


// // =====================
// // VALIDATION
// // =====================

// function validate_enquiry(doc) {

//     let required = [

//         "lead_name",
//         "company_name",
//         "mobile_no",
//         "email_id",
//         "custom_lead_type",
//         "territory",
//         "source"
//     ];

//     required.forEach(function(field) {

//         if (!doc[field]) {

//             throw new Error(
//                 field.replaceAll("_", " ") +
//                 " is mandatory"
//             );
//         }
//     });

//     // EMAIL
//     let email_regex =
//         /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!email_regex.test(doc.email_id)) {

//         throw new Error("Invalid Email ID");
//     }

//     // MOBILE
//     let mobile_regex =
//         /^[0-9]{10}$/;

//     if (!mobile_regex.test(doc.mobile_no)) {

//         throw new Error(
//             "Contact Number must be exactly 10 digits"
//         );
//     }
// }


// // =====================
// // RESET BUTTON
// // =====================

// $(document).off("click", "#reset_enquiry_btn");

// $(document).on("click", "#reset_enquiry_btn", function() {

//     $("#lead_name").val("");

//     $("#company_name").val("");

//     $("#mobile_no").val("");

//     $("#email_id").val("");

//     $("#territory").val("");

//     $("#source").val("");

//     $("#lead_owner").val("");

//     $("#notes").val("");

//     if (window.rm_control) {
//         window.rm_control.set_value("");
//     }

//     apply_role_defaults();
// });




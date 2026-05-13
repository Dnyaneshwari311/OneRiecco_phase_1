window.open_rfq_detail = function(rfq_name) {

    console.log("OPEN RFQ RAW:", rfq_name);

    load_rfq_detail_view(rfq_name);
};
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

function load_rfq_list() {

    $("#dynamic-content").html(`

        <div class="top-header">
            <div>
                <span class="page-title">RFQ Register</span>
                <span class="fy-tag">FY 2025-26</span>
            </div>
        </div>

        <div class="form-wrapper" style="padding-bottom:0;">
            <div class="stats-grid">

                <div class="stat-card">
                    <div>Open RFQs</div>
                    <div class="stat-value" id="rfq-open">0</div>
                    <div style="color:#ef4444;font-size:12px;">Deadline Near</div>
                </div>

                <div class="stat-card">
                    <div>Awaiting Decision</div>
                    <div class="stat-value" id="rfq-await">0</div>
                    <div style="font-size:12px;">Feasibility Done</div>
                </div>

                <div class="stat-card">
                    <div>Converted to Offers</div>
                    <div class="stat-value" id="rfq-converted">0</div>
                    <div style="font-size:12px;color:#16a34a;">This Quarter</div>
                </div>

            </div>
        </div>

        <div style="margin:15px 30px; background:#fef3c7; padding:10px; border-radius:6px; font-size:13px;">
            ⚠ RFQs with deadlines approaching soon. Take action.
        </div>

        <div style="padding:0 30px;">
            <div class="tabs" style="display: flex; gap: 25px; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">
                <span class="tab active" data-status="" id="tab-all" style="cursor: pointer; padding: 6px 0;">All RFQs (0)</span>
                <span class="tab" data-status="Open" id="tab-open" style="cursor: pointer; padding: 6px 0;">Open (0)</span>
                <span class="tab" data-status="Under Review" id="tab-review" style="cursor: pointer; padding: 6px 0;">Under Review (0)</span>
               
                <span class="tab" data-status="Accepted" id="tab-accepted" style="cursor: pointer; padding: 6px 0;">Accepted (0)</span>
                <span class="tab" data-status="No-Bid" id="tab-no-bid" style="cursor: pointer; padding: 6px 0;">No-Bid (0)</span>
            </div>
        </div>

        <div style="display:flex; gap:10px; padding:15px 30px;">
            <button class="btn-onerieco-primary" id="new-rfq-btn">+ New RFQ</button>

            <div style="display:flex; gap:10px; padding:15px; flex-wrap:wrap;">
                    
                <input id="rfq-search" placeholder="Search RFQ, Customer..." class="custom-input" style="width:220px">

                <select id="rfq-industry-filter" class="custom-input" style="width:180px">
                    <option value="">All Industries</option>
                </select>

                <select id="rfq-status-filter" class="custom-input" style="width:160px">
                    <option value="">All Status</option>
                    <option>Open</option>
                   
                    <option>Accepted</option>
                    <option>No-Bid</option>
                </select>
            </div>
        </div>

        <div style="padding:0 30px;">
            <div id="rfq-table"></div>
        </div>
    `);

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Customer RFQ",
            fields: [
                "name",
                "lead",
                "customer_name",
                "rfq_reference",
                "rfq_type",
                "received_date",
                "submission_deadline",
                "product",
                "estimated_value",
                "scope",
                "status",
                "rfq_document_attachment"
            ],
            order_by: "creation desc"
        },
        callback: function(r) {

            let data = r.message || [];

            if (!data.length) {
                $("#rfq-table").html(`<div style="padding:20px;">No RFQs Found</div>`);
                return;
            }

            // --- Calculate tab counts dynamically ---
            let all_count = data.length;
            let open_count = data.filter(d => (d.status || "Open") === "Open").length;
            let review_count = data.filter(d => (d.status || "Open") === "Under Review").length;
            
            // Evaluates count of Awaiting Decision 
            let await_count = data.filter(d => 
                ["Feasibility Review", "Bid Decision Pending"].includes(d.status)
            ).length;

            let accepted_count = data.filter(d => (d.status || "").includes("Accepted")).length;
            let nobid_count = data.filter(d => (d.status || "") === "No-Bid").length;

            // Update Tab Headings
            $("#tab-all").text(`All RFQs (${all_count})`);
            $("#tab-open").text(`Open (${open_count})`);
            $("#tab-review").text(`Under Review (${review_count})`);
            
            $("#tab-accepted").text(`Accepted (${accepted_count})`);
            $("#tab-no-bid").text(`No-Bid (${nobid_count})`);

            let html = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>RFQ ID</th>
                        <th>Lead</th>
                        <th>Customer</th>
                        <th>Reference</th>
                        <th>Type</th>
                        <th>Received</th>
                        <th>Deadline</th>
                        <th>Product</th>
                        <th>Value</th>
                        <th>Scope</th>
                        <th>Status</th>
                        <th>Attachment</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
            `;

            data.forEach(d => {

                html += `
                <tr>
                    <td style="color:#2563eb; cursor:pointer"
                      onclick="open_rfq_detail('${d.name}'); load_view('rfq-detail');">
                        ${d.name}
                    </td>

                    <td>${d.lead || '-'}</td>

                    <td><b>${d.customer_name || '-'}</b></td>

                    <td>${d.rfq_reference || '-'}</td>

                    <td>${d.rfq_type || '-'}</td>

                    <td>${d.received_date || '-'}</td>

                    <td style="color:${is_deadline_close(d.submission_deadline) ? '#ef4444' : '#64748b'}; font-weight:${is_deadline_close(d.submission_deadline) ? '700' : '400'}">
                        ${d.submission_deadline || '-'}
                    </td>

                    <td>${d.product || '-'}</td>

                    <td>₹${d.estimated_value || 0}</td>
                    <td>${d.scope || '-'}</td>
                    <td>
                        <span class="badge-status">
                            ${d.status || 'Open'}
                        </span>
                    </td>
                                        
                    <td>
                        ${d.rfq_document_attachment 
                            ? `<a href="${d.rfq_document_attachment}" target="_blank">📎 View</a>` 
                            : '-'}
                    </td>
                    
                    <td>
                        ${get_rfq_action(d)}  
                    </td>
                </tr>
                `;
            });

            html += `</tbody></table>`;

            $("#rfq-table").html(html);
        }
    });

    load_rfq_filters();
    bind_rfq_filter_events();
    load_rfq_data();
    bind_rfq_actions();
    load_rfq_summary_counts();
}

function load_rfq_summary_counts() {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Customer RFQ",
            fields: ["name", "status"]
        },
        callback: function (r) {

            let data = r.message || [];

            let open = 0;
            let awaiting = 0;
            let converted = 0;

            data.forEach(d => {

                let status = d.status || "Open";

                // 🔵 Open RFQs
                if (status === "Open") {
                    open++;
                }

                // 🟡 Awaiting Decision
                else if (status === "Under Review" || status === "Submitted") {
                    awaiting++;
                }

                // 🟢 Converted to Offers
                else if (status === "Accepted") {
                    converted++;
                }
            });

            $("#rfq-open").text(open);
            $("#rfq-await").text(awaiting);
            $("#rfq-converted").text(converted);
        }
    });
}

function get_rfq_action(d) {
    let status = d.status || "Open";

    // 🔵 OPEN
    if (status === "Open") {
        return `
            <div style="display:flex; gap:5px;">
                <button class="act-btn open-rfq" data-name="${d.name}">
                    Open
                </button>
                <button class="act-btn accept-rfq" data-name="${d.name}" style="background:#16a34a; color:white; border:none;">
                    Accept
                </button>
            </div>
        `;
    }

    // 🟡 UNDER REVIEW
    if (status === "Under Review") {
        return `
            <div style="display:flex; gap:5px;">
                <button class="act-btn open-rfq" data-name="${d.name}">
                    View
                </button>
                <button class="act-btn accept-rfq" data-name="${d.name}" style="background:#16a34a; color:white; border:none;">
                    Accept
                </button>
            </div>
        `;
    }

    // 🟢 ACCEPTED
    if (status === "Accepted") {
        return `
            <button 
                class="act-btn view-offer" 
                data-lead="${d.lead || ''}"
                data-product="${d.product || ''}"
                data-estimated="${d.estimated_value || 0}">
                View Offer
            </button>
        `;
    }

    // 🔴 NO BID
    if (status === "No-Bid") {
        return `
            <button class="act-btn analysis-rfq" data-name="${d.name}">
                Analysis
            </button>
        `;
    }

    return "-";
}
function bind_rfq_actions() {

    $(document).off("click", ".open-rfq").on("click", ".open-rfq", function () {
        let name = $(this).data("name");
        frappe.set_route("Form", "Customer RFQ", name);
    });

    // Handle Accept RFQ Button
    $(document).off("click", ".accept-rfq").on("click", ".accept-rfq", function () {
        let name = $(this).data("name");
        
        frappe.call({
            method: "frappe.client.set_value",
            args: {
                doctype: "Customer RFQ",
                name: name,
                fieldname: "status",
                value: "Accepted"
            },
            callback: function(r) {
                if (!r.exc) {
                    frappe.show_alert({
                        message: __('RFQ Accepted successfully'),
                        indicator: 'green'
                    });
                    
                    // Reload the register/list view and refresh summary counts
                    load_rfq_list();
                    load_rfq_summary_counts();
                }
            }
        });
    });

    $(document).off("click", ".view-offer").on("click", ".view-offer", function () {
        let lead = $(this).data("lead");
        let product = $(this).data("product");
        let estimated_value = $(this).data("estimated");

        console.log("📤 FROM RFQ:", { lead, product, estimated_value });

        localStorage.setItem("selected_lead_for_offer", lead);
        localStorage.setItem("selected_product_for_offer", product);
        localStorage.setItem("selected_estimated_value", estimated_value);

        load_view("offer-form");
    });

    $(document).off("click", ".analysis-rfq").on("click", ".analysis-rfq", function () {
        let name = $(this).data("name");
        load_rfq_analysis(name);
    });
}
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


function is_deadline_close(date) {

    if (!date) return false;

    let today = new Date();
    let deadline = new Date(date);

    let diff = (deadline - today) / (1000 * 60 * 60 * 24);

    return diff <= 2; // 🔥 within 48 hours
}

$(document).off("change", "#rfq-lead").on("change", "#rfq-lead", function () {

    let selected = $(this).find("option:selected");
    let customer = selected.data("cust");

    $("#rfq-cust").val(customer || "");
});


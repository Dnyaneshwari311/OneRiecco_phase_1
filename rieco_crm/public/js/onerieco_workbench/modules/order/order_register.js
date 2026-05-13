



// $(document).off("click", ".nav-item[data-view='orders']")
// .on("click", ".nav-item[data-view='orders']", function (e) {
//     e.preventDefault();
//     e.stopPropagation();
//     load_order_register_page();
// });


// function load_order_register_page() {

//     $("#dynamic-content").html(`
//         <div class="page" id="page-orders">

//             <!-- ✅ HEADER (ADD THIS) -->
//             <div class="top-header" style="
//                 display:flex;
//                 justify-content:space-between;
//                 align-items:center;
//                 margin-bottom:16px;
//             ">
//                 <div>
//                     <div style="font-size:18px; font-weight:600;">
//                         Order Register
//                         <span style="
//                             font-size:12px;
//                             background:#f3f3f3;
//                             padding:3px 8px;
//                             border-radius:6px;
//                             margin-left:8px;
//                             color:#666;
//                         ">
//                             FY ${frappe.defaults.get_user_default("fiscal_year") || "2026-27"}
//                         </span>
//                     </div>
//                 </div>

//                 <div style="font-size:12px; color:#666;">
//                     ${frappe.datetime.str_to_user(frappe.datetime.get_today())}
//                 </div>
//             </div>

//             <!-- STATS -->
//             <div id="orders-stats"></div>

//             <!-- INFO BAR -->
//             <div class="alert alert-info" style="margin-bottom:16px">
//                 <span>ℹ</span>
//                 <span>
//                     <strong>Phase 1 Note:</strong>
//                     SAP integration is manual. After order confirmation, export SAP sheet.
//                 </span>
//             </div>

//             <!-- ORDERS -->
//             <div id="orders-container"></div>

//         </div>
//     `);

//     load_orders_data();
// }
// // function load_orders_data() {

// //     frappe.call({
// //         method: "frappe.client.get_list",
// //         args: {
// //             doctype: "Sales Order",
// //             fields: [
// //                 "name",
// //                 "customer",
// //                 "transaction_date",
// //                 "grand_total",
// //                 "status"
// //             ],
// //             order_by: "creation desc",
// //             limit_page_length: 50
// //         },
// //         callback: function (r) {

// //             let orders = r.message || [];

// //             render_order_stats(orders);
// //             render_order_cards(orders);
// //         }
// //     });
// // }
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

//             // 🔥 Now fetch full details including items
//             fetch_order_details(orders);
//         }
//     });
// }
// function fetch_order_details(orders) {

//     let promises = orders.map(o => {

//         return new Promise(resolve => {

//             frappe.call({
//                 method: "frappe.client.get",
//                 args: {
//                     doctype: "Sales Order",
//                     name: o.name
//                 },
//                 callback: function (r) {
//                     resolve(r.message);
//                 }
//             });

//         });

//     });

//     Promise.all(promises).then(full_orders => {
//         render_order_stats(full_orders);
//         render_order_cards(full_orders);
        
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


// // function render_order_cards(orders) {

// //     let html = "";

// //     if (!orders.length) {
// //         html = `<div style="padding:10px;color:#999">No records found</div>`;
// //         $("#orders-container").html(html);
// //         return;
// //     }

// //     orders.forEach(o => {

// //         let badge = "badge-gray";
// //         let label = o.status || "Draft";

// //         if (o.status === "Confirmed" || o.status === "Approved") {
// //             badge = "badge-green";
// //             label = "Confirmed ✔";
// //         } else if (o.status === "Pending") {
// //             badge = "badge-amber";
// //         }

// //         html += `
// //             <div class="order-card" style="padding:14px; margin-bottom:10px; border:1px solid #eee; border-radius:10px; background:#fff;">

// //                 <!-- TOP ROW -->
// //                 <div style="display:flex; justify-content:space-between; align-items:center;">

// //                     <div>
// //                         <div style="font-weight:600; font-size:14px;">
// //                             ${o.name} · ${o.customer || "-"}
// //                         </div>

// //                         <div style="font-size:12px; color:#666; margin-top:3px;">
// //                             Customer PO: ${o.po_no || o.customer_po || "-"} |
// //                             PO Date: ${o.transaction_date || o.po_date || "-"} 
                           
// //                         </div>
// //                     </div>

// //                     <div style="text-align:right;">
// //                         <div style="font-weight:600; color:#111;">
// //                             ₹${format_currency(o.grand_total || o.total || 0)}
// //                         </div>

// //                         <span class="badge ${badge}" style="margin-top:5px; display:inline-block;">
// //                             ${label}
// //                         </span>
// //                     </div>

// //                 </div>

// //                 <!-- MIDDLE GRID ROW (UPDATED AS PER YOUR FORM) -->
// //                 <div style="
// //                     display:grid;
// //                     grid-template-columns: 1.5fr 1fr 1fr 1.5fr 1fr;
// //                     gap:10px;
// //                     margin-top:12px;
// //                     font-size:12px;
// //                     color:#444;
// //                     border-top:1px solid #f0f0f0;
// //                     padding-top:10px;
// //                 ">

// //                     <!-- PRODUCT NAME -->
// //                     <div>
// //                         <div style="color:#888;">Product</div>
// //                         <div><b>${o.product_name || o.items?.[0]?.item_name || o.items?.[0]?.item_code || "-"}</b></div>
// //                     </div>

// //                    <div>
// //     <div style="color:#888;">Delivery</div>
// //     <div>
// //         ${o.delivery_months ? o.delivery_months + " month(s)" : ""}
// //         <br/>
// //         <span style="color:#999;">
// //             ${o.items?.[0]?.delivery_date || "-"}
// //         </span>
// //     </div>
// // </div>

                   
// //                    <div>
// //     <div style="color:#888;">Product Offer</div>
// //     <div>
// //         ${o.custom_product_offer 
// //             ? `<a href="/app/product-offer-details/${o.custom_product_offer}" target="_blank">
// //                 ${o.custom_product_offer}
// //                </a>` 
// //             : "-"
// //         }
// //     </div>
// // </div>

// //                     <!-- SAP ORDER -->
// //                     <div>
// //                         <div style="color:#888;">SAP Order</div>
// //                         <div>
// //                             ${o.sap_order
// //                                 ? `<span style="color:green;">${o.sap_order} ✔</span>`
// //                                 : "-"
// //                             }
// //                         </div>
// //                     </div>

// //                 </div>

// //             </div>
// //         `;
// //     });

// //     $("#orders-container").html(html);
// // }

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
        
//         // Define Status colors
//         if (["To Deliver and Bill", "Completed", "Approved"].includes(o.status)) {
//             badge = "badge-green";
//             label = "Confirmed ✔";
//         } else if (o.status === "To Approve" || o.status === "Draft") {
//             badge = "badge-amber";
//             label = "Pending";
//         }

//         html += `
//             <div class="order-card" style="padding:14px; margin-bottom:15px; border:1px solid #eee; border-radius:10px; background:#fff; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">

//                 <!-- TOP ROW -->
//                 <div style="display:flex; justify-content:space-between; align-items:center;">
//                     <div>
//                         <div style="font-weight:600; font-size:14px;">
//                             ${o.name} · ${o.customer || "-"}
//                         </div>
//                         <div style="font-size:12px; color:#666; margin-top:3px;">
//                             CP: ${o.po_no || "-"} | Date: ${o.transaction_date || "-"} 
//                         </div>
//                     </div>

//                     <div style="text-align:right;">
//                         <div style="font-weight:600; color:#111;">
//                             ₹${format_currency(o.grand_total || 0)}
//                         </div>
//                         <span class="badge ${badge}" style="margin-top:5px; display:inline-block;">
//                             ${label}
//                         </span>
//                     </div>
//                 </div>

//                 <!-- MIDDLE GRID -->
//                 <div style="display:grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap:10px; margin-top:12px; font-size:12px; border-top:1px solid #f0f0f0; padding-top:10px;">
//                     <div>
//                         <div style="color:#888;">Product</div>
//                         <div style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
//                             <b>${o.items?.[0]?.item_name || o.items?.[0]?.item_code || "-"}</b>
//                         </div>
//                     </div>
//                     <div>
//                         <div style="color:#888;">Delivery</div>
//                         <div>${o.items?.[0]?.delivery_date || "-"}</div>
//                     </div>
//                     <div>
//                         <div style="color:#888;">Offer ID</div>
//                         <div>${o.custom_product_offer || "-"}</div>
//                     </div>
//                     <div>
//                         <div style="color:#888;">SAP Order</div>
//                         <div>${o.sap_order ? `<span style="color:green;">${o.sap_order}</span>` : `<span style="color:#ccc;">N/A</span>`}</div>
//                     </div>
//                 </div>

//                 <!-- ACTION BUTTONS -->
//                 <div style="margin-top:15px; display:flex; gap:8px; border-top:1px dashed #eee; padding-top:12px;">
                    
//                     ${(o.status === "To Approve" || o.status === "Draft") ? `
//                         <button class="btn btn-xs btn-primary" onclick="update_order_status('${o.name}', 'Submit')">Approve</button>
//                         <button class="btn btn-xs btn-default" style="color:red; border-color:#ffcccc" onclick="update_order_status('${o.name}', 'Cancel')">Reject</button>
//                     ` : ''}

//                     ${(o.status === "To Deliver and Bill" || o.status === "Completed") ? `
//                         <button class="btn btn-xs btn-default" style="background:#f0f7ff; border-color:#d1e3ff;" onclick="export_sap_sheet('${o.name}')">
//                             <span>📥</span> Export SAP Sheet
//                         </button>
//                     ` : ''}

//                     <button class="btn btn-xs btn-default" style="margin-left:auto;" onclick="frappe.set_route('Form', 'Sales Order', '${o.name}')">View</button>
//                 </div>

//             </div>
//         `;
//     });

//     $("#orders-container").html(html);
// }
// function format_currency(num) {
//     return (num || 0).toLocaleString("en-IN");
// }

// // function fetch_product_offer_ids(orders) {

// //     let promises = orders.map(o => {

// //         return new Promise(resolve => {

// //             if (!o.custom_product_offer) {
// //                 o.product_offer_display_id = null;
// //                 return resolve(o);
// //             }

// //             frappe.call({
// //                 method: "frappe.client.get_value",
// //                 args: {
// //                     doctype: "Product Offer details",
// //                     filters: { name: o.custom_product_offer },
// //                     fieldname: ["product_offer_id"]  // 🔥 YOUR FIELD NAME
// //                 },
// //                 callback: function (r) {

// //                     o.product_offer_display_id = r.message?.product_offer_id || o.custom_product_offer;
// //                     resolve(o);
// //                 }
// //             });

// //         });

// //     });

// //     Promise.all(promises).then(updated_orders => {
// //         render_order_stats(updated_orders);
// //         render_order_cards(updated_orders);
// //     });
// // }

// // Function to Approve/Reject (Submit/Cancel)
// function update_order_status(docname, action) {
//     frappe.confirm(`Are you sure you want to ${action.toLowerCase()} order ${docname}?`, () => {
        
//         let method = "frappe.client.submit";
        
//         if (action === "Cancel") {
//             method = "frappe.client.cancel";
//         }

//         frappe.call({
//             method: method,
//             args: {
//                 doc: {
//                     doctype: "Sales Order",
//                     name: docname
//                 }
//             },
//             callback: function(r) {
//                 if (!r.exc) {
//                     let message = action === "Submit" ? __("Order Submitted") : __("Order Cancelled");
//                     frappe.show_alert({ message: message, indicator: 'green' });
//                     load_orders_data(); // Refresh list
//                 }
//             }
//         });
//     });
// }

// // Function to Export SAP CSV/Excel
// function export_sap_sheet(docname) {
//     frappe.show_alert({message: __("Generating SAP Export..."), indicator: 'blue'});
    
//     // Logic to trigger a print format or custom CSV export
//     // Example: redirecting to a custom server-side export route
//     window.open(`/api/method/your_app.utils.export_sap?name=${docname}`, '_blank');
// }



$(document).off("click", ".nav-item[data-view='orders']")
.on("click", ".nav-item[data-view='orders']", function (e) {
    e.preventDefault();
    e.stopPropagation();
    load_order_register_page();
});


function load_order_register_page() {

    $("#dynamic-content").html(`
        <div class="page" id="page-orders">

            <div class="top-header" style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                margin-bottom:16px;
            ">
                <div>
                    <div style="font-size:18px; font-weight:600;">
                        Order Register
                        <span style="
                            font-size:12px;
                            background:#f3f3f3;
                            padding:3px 8px;
                            border-radius:6px;
                            margin-left:8px;
                            color:#666;
                        ">
                            FY ${frappe.defaults.get_user_default("fiscal_year") || "2026-27"}
                        </span>
                    </div>
                </div>

                <div style="font-size:12px; color:#666;">
                    ${frappe.datetime.str_to_user(frappe.datetime.get_today())}
                </div>
            </div>

            <div id="orders-stats"></div>

            <div class="alert alert-info" style="margin-bottom:16px">
                <span>ℹ</span>
                <span>
                    <strong>Phase 1 Note:</strong>
                    SAP integration is manual. After order confirmation, export SAP sheet.
                </span>
            </div>

            <div id="orders-container"></div>

        </div>
    `);

    load_orders_data();
}

function load_orders_data() {
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Sales Order",
            fields: [
                "name",
                "customer",
                "transaction_date",
                "grand_total",
                "status"
            ],
            order_by: "creation desc",
            limit_page_length: 50
        },
        callback: function (r) {
            let orders = r.message || [];
            fetch_order_details(orders);
        }
    });
}

function fetch_order_details(orders) {
    let promises = orders.map(o => {
        return new Promise(resolve => {
            frappe.call({
                method: "frappe.client.get",
                args: {
                    doctype: "Sales Order",
                    name: o.name
                },
                callback: function (r) {
                    resolve(r.message);
                }
            });
        });
    });

    Promise.all(promises).then(full_orders => {
        render_order_stats(full_orders);
        render_order_cards(full_orders);
    });
}

function render_order_stats(orders) {
    let mtd_total = 0;
    let confirmed = 0;
    let pending = 0;

    let current_month = frappe.datetime.get_today().slice(0, 7);

    orders.forEach(o => {
        if (o.transaction_date && o.transaction_date.startsWith(current_month)) {
            mtd_total += o.grand_total || 0;
        }

        if (o.status === "To Deliver and Bill" || o.status === "Completed") {
            confirmed++;
        }

        if (o.status === "Draft" || o.status === "To Approve") {
            pending++;
        }
    });

    let html = `
        <div class="stats-grid stats-grid-3" style="margin-bottom:20px">

            <div class="stat-card green">
                <div class="stat-label">Orders Booked (MTD)</div>
                <div class="stat-value">₹${format_currency(mtd_total)}</div>
                <div class="stat-sub">${confirmed} confirmed</div>
            </div>

            <div class="stat-card amber">
                <div class="stat-label">Pending Approvals</div>
                <div class="stat-value">${pending}</div>
                <div class="stat-sub">Needs action</div>
            </div>

            <div class="stat-card red">
                <div class="stat-label">SAP Sync Pending</div>
                <div class="stat-value">--</div>
                <div class="stat-sub">Custom logic</div>
            </div>

        </div>
    `;

    $("#orders-stats").html(html);
}

function render_order_cards(orders) {
    let html = "";

    if (!orders.length) {
        html = `<div style="padding:10px;color:#999">No records found</div>`;
        $("#orders-container").html(html);
        return;
    }

    orders.forEach(o => {
        let badge = "badge-gray";
        let label = o.status || "Draft";
        
        if (["To Deliver and Bill", "Completed", "Approved"].includes(o.status)) {
            badge = "badge-green";
            label = "Confirmed ✔";
        } else if (o.status === "To Approve" || o.status === "Draft") {
            badge = "badge-amber";
            label = "Pending";
        }

        html += `
            <div class="order-card" style="padding:14px; margin-bottom:15px; border:1px solid #eee; border-radius:10px; background:#fff; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">

                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <div style="font-weight:600; font-size:14px;">
                            ${o.name} · ${o.customer || "-"}
                        </div>
                        <div style="font-size:12px; color:#666; margin-top:3px;">
                            CP: ${o.po_no || "-"} | Date: ${o.transaction_date || "-"} 
                        </div>
                    </div>

                    <div style="text-align:right;">
                        <div style="font-weight:600; color:#111;">
                            ₹${format_currency(o.grand_total || 0)}
                        </div>
                        <span class="badge ${badge}" style="margin-top:5px; display:inline-block;">
                            ${label}
                        </span>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap:10px; margin-top:12px; font-size:12px; border-top:1px solid #f0f0f0; padding-top:10px;">
                    <div>
                        <div style="color:#888;">Product</div>
                        <div style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                            <b>${o.items?.[0]?.item_name || o.items?.[0]?.item_code || "-"}</b>
                        </div>
                    </div>
                    <div>
                        <div style="color:#888;">Delivery</div>
                        <div>${o.items?.[0]?.delivery_date || "-"}</div>
                    </div>
                    <div>
                        <div style="color:#888;">Offer ID</div>
                        <div>${o.custom_product_offer || "-"}</div>
                    </div>
                    <div>
                        <div style="color:#888;">SAP Order</div>
                        <div>${o.sap_order ? `<span style="color:green;">${o.sap_order}</span>` : `<span style="color:#ccc;">N/A</span>`}</div>
                    </div>
                </div>

                <div style="margin-top:15px; display:flex; justify-content:space-between; align-items:center; border-top:1px dashed #eee; padding-top:12px;">
                    
                    <div style="display:flex; gap:8px;">
                        ${(o.status === "To Approve" || o.status === "Draft") ? `
                            <button class="btn btn-xs" style="background-color: #28a745; color: #fff; border: none; padding: 4px 10px;" onclick="update_order_status('${o.name}', 'Submit')">
                                ✔ Approve Order
                            </button>
                            <button class="btn btn-xs btn-default" style="padding: 4px 10px;" onclick="request_clarification('${o.name}')">
                                Request Clarification
                            </button>
                            <button class="btn btn-xs btn-default" style="color: red; border-color: #ff9999; padding: 4px 10px;" onclick="update_order_status('${o.name}', 'Cancel')">
                                ✕ Reject
                            </button>
                        ` : ''}
                    </div>

                    <div style="display:flex; gap:8px;">
                        <button class="btn btn-xs btn-default" style="color: #333; padding: 4px 10px;" onclick="export_sap_sheet('${o.name}')">
                            📄 Export SAP Data Sheet
                        </button>
                        <button class="btn btn-xs btn-default" style="color: #333; padding: 4px 10px;" onclick="frappe.set_route('Form', 'Sales Order', '${o.name}')">
                            View
                        </button>
                    </div>
                </div>

            </div>
        `;
    });

    $("#orders-container").html(html);
}

function format_currency(num) {
    return (num || 0).toLocaleString("en-IN");
}

function update_order_status(docname, action) {
    frappe.confirm(`Are you sure you want to ${action === 'Submit' ? 'approve' : 'reject'} order ${docname}?`, () => {
        // Fetch the latest document state to avoid "Document has been modified" conflict
        frappe.call({
            method: "frappe.client.get",
            args: {
                doctype: "Sales Order",
                name: docname
            },
            callback: function(response) {
                if (response.message) {
                    let latest_doc = response.message;
                    let method = action === "Submit" ? "frappe.client.submit" : "frappe.client.cancel";

                    frappe.call({
                        method: method,
                        args: {
                            doc: latest_doc
                        },
                        callback: function(r) {
                            if (!r.exc) {
                                let message = action === "Submit" ? __("Order Submitted") : __("Order Cancelled");
                                frappe.show_alert({ message: message, indicator: 'green' });
                                load_orders_data(); // Refresh the list
                            }
                        }
                    });
                }
            }
        });
    });
}

function request_clarification(docname) {
    frappe.prompt([
        {
            label: __('Reason for Clarification'),
            fieldname: 'reason',
            fieldtype: 'Small Text',
            reqd: 1
        }
    ], function(values) {
        frappe.show_alert({
            message: __('Clarification requested for ') + docname,
            indicator: 'blue'
        });
    }, __('Request Clarification'), __('Submit'));
}

function export_sap_sheet(docname) {
    frappe.show_alert({message: __("Generating SAP Export..."), indicator: 'blue'});
    window.open(`/api/method/your_app.utils.export_sap?name=${docname}`, '_blank');
}
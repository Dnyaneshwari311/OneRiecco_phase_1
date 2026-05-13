
// =====================
// LOAD FORM UI
// =====================
function load_new_order_booking() {

    $("#dynamic-content").html(`

        <div class="page" id="page-order-detail">

            <div class="card">

                <div class="card-header">
                    <div class="card-title">New Order Booking</div>
                    <span class="badge badge-gray">Sales Order</span>
                </div>

                <div class="card-body">

                    <div class="form-grid">

                        <!-- PRODUCT OFFER -->
                        <div class="form-group">
                            <div class="form-label">Linked Product Offer *</div>
                            <select id="order-product-offer" class="custom-input">
                                <option value="">-- Select Product Offer --</option>
                            </select>
                        </div>

                        <!-- CUSTOMER -->
                        <div class="form-group">
                            <div class="form-label">Customer Name</div>
                            <input id="order-customer" class="custom-input" readonly />
                        </div>

                        <!-- PO NUMBER -->
                        <div class="form-group">
                            <div class="form-label">Customer PO Number *</div>
                            <input id="order-po" class="custom-input" />
                        </div>

                        <!-- PO DATE -->
                        <div class="form-group">
                            <div class="form-label">Customer PO Date *</div>
                            <input type="date" id="order-date" class="custom-input" />
                        </div>

                        <!-- VALUE -->
                        <div class="form-group">
                            <div class="form-label">PO Value</div>
                            <input type="number" id="order-value" class="custom-input" />
                        </div>

                        <!-- DELIVERY -->
                        <div class="form-group">
                            <div class="form-label">Delivery (months)</div>
                            <input type="number" id="order-delivery" class="custom-input" />
                        </div>

                        <!-- PAYMENT -->
                        <div class="form-group">
                            <div class="form-label">Payment Terms</div>
                            <select id="order-payment" class="custom-input">
                                <option>30% advance + milestones</option>
                                <option>20% advance + 80% on delivery</option>
                                <option>Letter of Credit</option>
                            </select>
                        </div>

                        <!-- SPECIAL -->
                        <div class="form-group">
                            <div class="form-label">Special Conditions</div>
                            <input id="order-special" class="custom-input" />
                        </div>

                        <!-- DEVIATION -->
                        <div class="form-group full">
                            <div class="form-label">Deviations</div>
                            <textarea id="order-deviation" class="custom-input"></textarea>
                        </div>

                    </div>

                    <!-- ACTIONS -->
                    <div class="form-actions">

                        <button class="btn btn-primary" id="submit-order">
                            Submit Order
                        </button>

                        <button class="btn" onclick="load_view('orders')">
                            Cancel
                        </button>

                    </div>

                    <div id="order-saved-msg"
                        class="alert alert-success"
                        style="display:none;margin-top:15px">
                        ✔ Order Submitted Successfully
                    </div>

                </div>
            </div>
        </div>
    `);

    load_product_offer_dropdown();
    bind_order_events();
}


// =====================
// PRODUCT OFFER DROPDOWN
// =====================
function load_product_offer_dropdown() {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Product Offer Details",
            fields: ["name", "customer_name", "product_name", "offered_amount"],
            filters: { workflow_state: "Approved" },
            limit_page_length: 100,
            ignore_permissions: 1
        },
        callback: function (r) {

            let list = r.message || [];
            let html = `<option value="">-- Select Product Offer --</option>`;

            list.forEach(o => {

                html += `
                    <option value="${o.name}"
                        data-customer="${o.customer_name || ''}"
                        data-product="${o.product_name || ''}"
                        data-value="${parseFloat(o.offered_amount) || 0}">
                        ${o.name} - ${o.customer_name || ''} - ₹${o.offered_amount || 0}
                    </option>
                `;
            });

            $("#order-product-offer").html(html);
        }
    });
}


// =====================
// EVENTS
// =====================
function bind_order_events() {

    // PRODUCT OFFER SELECT
    $(document).off("change", "#order-product-offer")
        .on("change", "#order-product-offer", function () {

            let opt = $(this).find(":selected");

            let rawCustomer = opt.data("customer") || "";

            // UI DISPLAY (KEEP M/s.)
            $("#order-customer").val(rawCustomer);

            // CLEAN VALUE FOR SAVE
            window.selected_customer_clean = clean_customer_name(rawCustomer);

            window.selected_product = opt.data("product");
            $("#order-value").val(parseFloat(opt.data("value")) || 0);
        });


    // SUBMIT ORDER
    $(document).off("click", "#submit-order")
        .on("click", "#submit-order", function () {

            let doc = {
                doctype: "Sales Order",

                transaction_date: $("#order-date").val(),

                items: [{
                    item_code: window.selected_product,
                    qty: 1,
                    rate: parseFloat($("#order-value").val()) || 0,
                    delivery_date: frappe.datetime.add_months(
                        $("#order-date").val(),
                        parseInt($("#order-delivery").val()) || 0
                    )
                }],

                custom_product_offer: $("#order-product-offer").val(),
                po_no: $("#order-po").val(),
                delivery_months: $("#order-delivery").val(),
                payment_terms: $("#order-payment").val(),
                special_conditions: $("#order-special").val(),
                deviation: $("#order-deviation").val()
            };

            get_customer_id_and_submit(doc);
        });
}


// =====================
// CUSTOMER RESOLUTION
// =====================
function get_customer_id_and_submit(doc) {

    // CASE 1: from Product Offer (FAST PATH)
    if (window.selected_customer_clean) {

        doc.customer = window.selected_customer_clean;
        insert_order(doc);
        return;
    }

    // CASE 2: manual typed customer
    let typed = clean_customer_name($("#order-customer").val());

    if (!typed) {
        frappe.msgprint("Please enter Customer");
        return;
    }

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Customer",
            fields: ["name", "customer_name"],
            limit_page_length: 200
        },
        callback: function (r) {

            let found = (r.message || []).find(c =>
                clean_customer_name(c.customer_name)
                    .toLowerCase()
                    .includes(typed.toLowerCase())
            );

            if (found) {

                doc.customer = found.name;
                insert_order(doc);

            } else {
                frappe.msgprint("❌ Customer not found. Please select from list.");
            }
        }
    });
}


// =====================
// INSERT SALES ORDER
// =====================
function insert_order(doc) {

    console.log("🚀 FINAL DOC:", doc);

    frappe.call({
        method: "frappe.client.insert",
        args: { doc },
        callback: function () {

            $("#order-saved-msg").show();

            setTimeout(() => {
                load_view("orders");
            }, 1200);
        }
    });
}







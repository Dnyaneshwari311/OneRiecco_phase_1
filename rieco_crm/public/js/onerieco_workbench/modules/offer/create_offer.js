
function load_offer_form() {

    let lead = localStorage.getItem("selected_lead_for_offer") || "";
    let product = localStorage.getItem("selected_product_for_offer") || "";
    let customer = localStorage.getItem("selected_customer_for_offer") || "";
    let estimated_value = localStorage.getItem("selected_estimated_value") || "";

console.log("📥 RECEIVED estimated_value:", estimated_value);

    // clear after use
    localStorage.removeItem("selected_product_for_offer");
    localStorage.removeItem("selected_customer_for_offer");
    // localStorage.removeItem("selected_estimated_value");
    

    frappe.call({
        method: "frappe.client.get",
        args: {
            doctype: "Web Form",
            name: "product-offer-form"
        },
        callback: function (r) {

            console.log("WEB FORM RESPONSE:", r);

            if (!r.message) {
                $("#dynamic-content").html("Web Form not found");
                return;
            }

            let web_form = r.message;
            let fields = web_form.web_form_fields || [];

            if (!fields.length) {
                $("#dynamic-content").html("No fields found in Web Form");
                return;
            }

            let html = build_offer_form(fields, lead, web_form);

            // ✅ 1. RENDER FIRST
            $("#dynamic-content").html(html);

            bind_offer_autofill();

            // =========================================
            // ✅ 2. THEN SET VALUES (VERY IMPORTANT)
            // =========================================
            setTimeout(() => {

               // ✅ STEP 1: SET VALUE FIRST
    if (estimated_value && $("#offered_amount").length) {
    $("#offered_amount").val(estimated_value);
    console.log("✅ OFFERED AMOUNT SET:", estimated_value);
}


                // ✅ SET PRODUCT FROM RFQ
                // if (product && $("#product_name").length) {
                //     $("#product_name").val(product);
                //     console.log("Product Set:", product);
                // }
                if (product && $("#product_name").length) {

                    $("#product_name").val(product);

                    fetch_ptd_doc(product, function (doc) {

                        if (!doc) {
                            console.error("No PTD found");
                            return;
                        }

                        console.log("PTD:", doc);

                    

        // =========================
        // ✅ 1. FILL DROPDOWN
        // =========================
        let dropdown = $("#layout_option");

        if (dropdown.length) {

            let layouts = doc.prd_layout || [];

            console.log("📦 PRD_LAYOUT:", layouts);

            if (layouts.length) {

                let options = `<option value="">Select Layout</option>`;

                layouts.forEach(row => {

                    let val = row.parameter;   // ✅ your correct field

                    if (val) {
                        options += `<option value="${val}">${val}</option>`;
                    }
                });

                dropdown.html(options);

            } else {
                dropdown.html(`<option>No Layout Found</option>`);
            }
        }

                        // 🔥 FILL ALL TABLES
                        render_child_table("site_condition", doc.prd_layout || []);
                        render_child_table("offer_performance_parameter", doc.performance_parameter || []);
                        render_child_table("offer_design_basis", doc.design_basis || []);

                        

                    });
                }
                // ✅ SET CUSTOMER FROM RFQ
                if (customer && $("#customer_name").length) {
                    $("#customer_name").val(customer);
                    console.log("Customer Set:", customer);
                }
                


                // ✅ SET OFFER NO FROM BACKEND
                if ($("#offer_no").length) {
                    set_offer_no_from_backend();
                } else {
                    console.error("Offer No field not found in DOM");
                }

            }, 300); // wait for DOM render
        }
    });
}
function build_offer_form(fields, lead) {

    let html = `
        <div class="top-header">
            <div>
                <span class="page-title">Create Product Offer</span>
                <span class="fy-tag">FY 2026-27</span>
            </div>
        </div>

        <div class="form-wrapper">
            <div class="form-card">

                <div class="card-header">
                    <div class="card-title">Offer Form</div>
                </div>

                <div class="form-grid">
    `;

    fields.forEach(f => {

        let fieldname = f.fieldname;
        // HIDE THESE FIELDS (ADD THIS BLOCK)
    const hidden_fields = ["approver", "product","quantity"]; // add any fieldnames you want to hide

    if (hidden_fields.includes(fieldname)) {
        return; // skip rendering
    }
        let label = f.label;
        let fieldtype = f.fieldtype;

        if (!label || !fieldname) return;

        let value = (fieldname === "lead") ? lead : "";

        // =========================
        // SECTION BREAK
        // =========================
        if (fieldtype === "Section Break") {
            html += `
                </div>
                <div class="section-break">
                    <h4>${label || ""}</h4>
                </div>
                <div class="form-grid">
            `;
            return;
        }



        // =========================
        // COLUMN BREAK
        // =========================
        if (fieldtype === "Column Break") {
            html += `<div class="column-break"></div>`;
            return;
        }

        // =========================
        // DATA / SMALL TEXT
        // =========================
        if (fieldtype === "Data" || fieldtype === "Small Text") {

        // ✅ SPECIAL CASE: OFFER NO FIELD
        if (fieldname === "offer_no") {

            html += `
                <div class="field-grp">
                    <label>${label}</label>
                    <input id="offer_no" class="custom-input" readonly />
                </div>
            `;

        } else {

            html += `
                <div class="field-grp">
                    <label>${label}</label>
                    <input id="${fieldname}" class="custom-input" value="${value}" />
                </div>
            `;
        }
    }

        // =========================
        // INT / FLOAT / CURRENCY
        // =========================
        else if (["Int", "Float", "Currency"].includes(fieldtype)) {

            html += `
                <div class="field-grp">
                    <label>${label}</label>
                    <input type="number" id="${fieldname}" class="custom-input" value="${value}" />
                </div>
            `;
        }
        

        // // =========================
        // // TEXT AREA
        // // =========================
        // else if (["Text", "Long Text", "Text Editor"].includes(fieldtype)) {

        //     html += `
        //         <div class="field-grp full-width">
        //             <label>${label}</label>
        //             <textarea id="${fieldname}" class="custom-input"></textarea>
        //         </div>
        //     `;
        // }
        // =========================
        // TEXT AREA
        // =========================
        else if (["Text", "Long Text", "Text Editor"].includes(fieldtype)) {

            if (fieldname === "other_charges" || fieldname === "payment_terms") {
                html += `
                    <div class="field-grp">
                        <label>${label}</label>
                        <input id="${fieldname}" class="custom-input" />
                    </div>
                `;
            } else {
                html += `
                    <div class="field-grp full-width">
                        <label>${label}</label>
                        <textarea id="${fieldname}" class="custom-input"></textarea>
                    </div>
                `;
            }
        }
        

        // =========================
        // SELECT
        // =========================
       else if (fieldtype === "Select") {

    //  SPECIAL CASE: Layout Dropdown (Dynamic)
    if (fieldname === "layout_option") {

        html += `
            <div class="field-grp">
                <label>${label}</label>
                <select id="layout_option" class="custom-input">
                    <option value="">Loading layouts...</option>
                </select>
            </div>
        `;

        //  Fetch layouts AFTER render
        // setTimeout(() => {
        //     load_layout_dropdown();
        // }, 300);

    } else {

        let options = (f.options || "").split("\n").filter(Boolean);

        html += `
            <div class="field-grp">
                <label>${label}</label>
                <select id="${fieldname}" class="custom-input">
                    <option value="">Select</option>
                    ${options.map(o => `<option value="${o}">${o}</option>`).join("")}
                </select>
            </div>
        `;
    }
}
        // =========================
        // LINK FIELD (Product → Item)
        // =========================
       else if (fieldtype === "Link") {

    if (fieldname === "product_name") {

        html += `
            <div class="field-grp">
                <label>${label}</label>
                <input 
                    id="product_name"
                    class="custom-input"
                    readonly
                />
            </div>
        `;

    } else {

        html += `
            <div class="field-grp">
                <label>${label}</label>
                <input 
                    id="${fieldname}" 
                    class="custom-input link-field"
                    data-doctype="${f.options}"
                />
                <div class="suggest-box" id="suggest-${fieldname}"></div>
            </div>
        `;
    }

}

        // =========================
        // TABLE (Placeholder UI)
        // =========================
       else if (fieldtype === "Table") {

    let child_doctype = f.options;

    html += `
        <div class="field-grp full-width table-block">
            <label>${label}</label>

            <div id="table-${fieldname}" class="table-wrapper">
                Loading table...
            </div>
        </div>
    `;

    // 🔥 move rendering AFTER DOM load
    setTimeout(() => {

        frappe.model.with_doctype(child_doctype, function () {

            let meta = frappe.get_meta(child_doctype);

            let fields = meta.fields.filter(f =>
                !["Section Break", "Column Break"].includes(f.fieldtype)
            );

            let table_html = `
                <table class="custom-table">
                    <thead>
                        <tr>
                            <th style="width:50px;">#</th>
                            ${fields.map(f => `
                                <th style="min-width:120px;">
                                    ${f.label}
                                </th>
                            `).join("")}
                        </tr>
                    </thead>

                    <tbody>
                        ${[1,2,3].map(row => `
                            <tr>
                                <td>${row}</td>

                                ${fields.map(f => `
                                    <td>
                                        <input 
                                            class="custom-input table-input"
                                            data-field="${f.fieldname}"
                                        />
                                    </td>
                                `).join("")}
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            `;

            $("#table-" + fieldname).html(table_html);

        });

    }, 300);
}
    });

    html += `
                </div>

                <div class="form-actions">
                    <button class="btn-onerieco-primary" id="save-offer">Save Offer</button>
                    <button class="btn-onerieco-outline" onclick="load_view('offers')">Cancel</button>
                </div>

            </div>
        </div>
    `;

    return html;
}



function load_layout_dropdown(product) {

    console.log("🔥 PRODUCT:", product);

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Product Technical Details",
            filters: { product: product },
            fields: ["name"],
            limit_page_length: 1,
            ignore_permissions: 1
        },
        callback: function (r) {

            console.log("📦 PTD LIST:", r);

            if (!r.message || !r.message.length) {
                console.error("❌ No Product Technical Details found");
                $("#layout_option").html(`<option>No PTD found</option>`);
                return;
            }

            let docname = r.message[0].name;

            console.log("👉 PTD NAME:", docname);

            frappe.call({
                method: "frappe.client.get",
                args: {
                    doctype: "Product Technical Details",
                    name: docname
                },
                callback: function (res) {

                    console.log("📦 FULL PTD DOC:", res);

                    let doc = res.message;

                    // 🔥 CHECK CHILD TABLE NAME HERE
                    console.log("👉 CHILD TABLE:", doc.prd_layout);

                    let layouts = doc.prd_layout || [];

                    if (!layouts.length) {
                        console.error("❌ No rows in prd_layout");
                        $("#layout_option").html(`<option>No Layouts</option>`);
                        return;
                    }

                    let options = `<option value="">Select Layout</option>`;

                    layouts.forEach(row => {
                        console.log("👉 ROW:", row);

                        // 🔥 CHECK FIELDNAME HERE
                        let val = row.product_layout;

                        if (val) {
                            options += `<option value="${val}">${val}</option>`;
                        }
                    });

                    $("#layout_option").html(options);
                }
            });
        }
    });
}
$(document).on("change", "#product_name", function () {
    load_layout_dropdown();
});
function fetch_ptd_doc(product, callback) {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Product Technical Details",
            filters: { product: product },
            fields: ["name"],
            limit_page_length: 1
        },
        callback: function (r) {

            if (!r.message.length) {
                callback(null);
                return;
            }

            frappe.call({
                method: "frappe.client.get",
                args: {
                    doctype: "Product Technical Details",
                    name: r.message[0].name
                },
                callback: function (res) {
                    callback(res.message);
                }
            });
        }
    });
}
// function render_child_table(fieldname, rows) {

//     // ✅ Define columns per table
//     const column_map = {
//         site_condition: [
//             { fieldname: "parameter", label: "Parameter" },
//             { fieldname: "range", label: "Range" },
//             { fieldname: "value", label: "Value" }
//         ],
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

//     if (!columns) {
//         console.error("No column config for", fieldname);
//         return;
//     }

//     // ✅ Build table
//     let html = `
//         <table class="custom-table">
//             <thead>
//                 <tr>
//                     <th>#</th>
//                     ${columns.map(col => `<th>${col.label}</th>`).join("")}
//                 </tr>
//             </thead>
//             <tbody>
//                 ${(rows.length ? rows : [{}]).map((row, i) => `
//                     <tr>
//                         <td>${i + 1}</td>

//                         ${columns.map(col => `
//                             <td>
//                                 <input class="custom-input table-input"
//                                     value="${row[col.fieldname] || ""}">
//                             </td>
//                         `).join("")}

//                     </tr>
//                 `).join("")}
//             </tbody>
//         </table>
//     `;

//     $("#table-" + fieldname).html(html);
// }

function render_child_table(fieldname, rows) {

    // 🔥 STATIC SITE CONDITION TABLE
    if (fieldname === "site_condition") {

        let static_rows = [
            { parameter: "RH Value (%)", range: "≤ 95%", value: "" },
            { parameter: "Elevation from MSL (m)", range: "0 – 1000 m", value: "" },
            { parameter: "Temperature Min to Max", range: "15°C – 40°C", value: "" },
            { parameter: "Wind velocity (m/s)", range: "≤ 47 m/s", value: "" },
            { parameter: "Seismic zone", range: "II / III", value: "" }
        ];

        let html = `
            <table class="custom-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Parameter</th>
                        <th>Range</th>
                        <th>Value</th>
                    </tr>
                </thead>
                <tbody>
                    ${static_rows.map((row, i) => `
                        <tr>
                            <td>${i + 1}</td>
                            <td><input class="custom-input" value="${row.parameter}" readonly></td>
                            <td><input class="custom-input" value="${row.range}" readonly></td>
                            <td><input class="custom-input" value="${row.value}"></td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        `;

        $("#table-site_condition").html(html);
        return;
    }

    // ✅ EXISTING LOGIC (for other tables)
    const column_map = {
        offer_performance_parameter: [
            { fieldname: "parameter", label: "Parameter" },
            { fieldname: "value", label: "Value" }
        ],
        offer_design_basis: [
            { fieldname: "parameter", label: "Parameter" },
            { fieldname: "value", label: "Value" }
        ]
    };

    let columns = column_map[fieldname];
    if (!columns) return;

    let html = `
        <table class="custom-table">
            <thead>
                <tr>
                    <th>#</th>
                    ${columns.map(col => `<th>${col.label}</th>`).join("")}
                </tr>
            </thead>
            <tbody>
                ${(rows || []).map((row, i) => `
                    <tr>
                        <td>${i + 1}</td>
                        ${columns.map(col => `
                            <td>
                                <input class="custom-input"
                                       value="${row[col.fieldname] || ""}">
                            </td>
                        `).join("")}
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;

    $("#table-" + fieldname).html(html);
}
function load_child_table(fieldname, source_rows) {

    let field = frappe.web_form.get_field(fieldname);

    if (!field || !field.grid) return;

    source_rows.forEach(row => {

        field.grid.add_new_row();

        let grid_rows = field.grid.grid_rows;
        let last_row = grid_rows[grid_rows.length - 1];

        last_row.doc.parameter = row.parameter || "";
        last_row.doc.value = row.value || "";

        last_row.refresh();
    });
}

$(document).on("input", ".link-field", function () {

    let value = $(this).val();
    let doctype = $(this).data("doctype");
    let field = $(this).attr("id");

    if (value.length < 1) return;

    // frappe.call({
    //     method: "frappe.client.get_list",
    //     args: {
    //         doctype: doctype,
    //         filters: [
    //             ["name", "like", `%${value}%`]
    //         ],
    //         fields: ["name"],
    //         limit_page_length: 10
    //     },
    frappe.call({
    method: "frappe.client.get_list",
    args: {
        doctype: doctype,

        // ✅ search by customer name (NOT ID)
        filters: [
            ["customer_name", "like", `%${value}%`]
        ],

        // ✅ fetch BOTH
        fields: ["name", "customer_name"],

        limit_page_length: 10
    },
        callback: function (r) {

            let list = r.message || [];

            // let html = list.map(d => `
            //     <div class="link-item" 
            //          data-field="${field}" 
            //          data-value="${d.name}">
            //         ${d.name}
            //     </div>
            // `).join("");
            let html = list.map(d => `
    <div class="link-item" 
         data-field="${field}" 
         data-value="${d.name}"              
         data-label="${d.customer_name}">
        ${d.customer_name} (${d.name})
    </div>
`).join("");

            $("#suggest-" + field)
                .html(html)
                .show();
        }
    });
});
function bind_offer_autofill() {

    const urlParams = new URLSearchParams(window.location.search);

    // -------------------------
    // DATE AUTO FILL
    // -------------------------
    const today = frappe.datetime.get_today();
    $("#date").val(today);

    // -------------------------
    // IF ITEMS PASSED IN URL
    // -------------------------
    if (urlParams.has("items")) {

        let items = JSON.parse(urlParams.get("items"));
        let item = items[0];

        // product autofill
        set_product_name(item);

        // amount + qty
        // $("#offered_amount").val(urlParams.get("final_total"));
        // $("#quantity").val(urlParams.get("quantity"));

        // amount + qty
if (!localStorage.getItem("selected_estimated_value")) {
    $("#offered_amount").val(urlParams.get("final_total"));
}

$("#quantity").val(urlParams.get("quantity"));

        // readonly product
        $("#product").prop("disabled", true);

        // fetch child tables
        fetch_child_tables(item);

        // approver
        get_approver_from_product(item);

        // offer no
        generate_offer_no().then((offer_no) => {
            g_offer_no = offer_no;
            $("#offer_no").val(g_offer_no).prop("readonly", true);
        });
    }

    // -------------------------
    // CUSTOMER PREFIX FIX
    // -------------------------
    let input = $("#customer_name");

    if (input.val() === "") {
        input.val("M/s. ");
    }

    input.on("input", function () {
        let v = $(this).val();
        if (!v.startsWith("M/s. ")) {
            $(this).val("M/s. " + v.replace("M/s.", "").trim());
        }
    });
}

$(document).on("click", ".link-item", function () {

    let field = $(this).data("field");

    let value = $(this).data("value");   // ✅ CUST-0001
    let label = $(this).data("label");   // M/s. Excellminds

    // show user-friendly name
    $("#" + field).val(label);

    // ✅ store real ID
    window.selected_customer = value;
    console.log("✅ Stored customer:", window.selected_customer)

    $("#suggest-" + field).hide();

    console.log("✅ Selected Customer:", value);
});

function get_table_data(fieldname, child_doctype) {

    let rows = [];

    $("#table-" + fieldname + " tbody tr").each(function () {

        let inputs = $(this).find("input");

        if (!inputs.length) return;

        let row = {
            doctype: child_doctype   // ✅ REQUIRED
        };

        if (fieldname === "site_condition") {
            row.parameter = inputs.eq(0).val();
            row.range = inputs.eq(1).val();
            row.value = inputs.eq(2).val();
        }

        if (fieldname === "offer_design_basis" || fieldname === "offer_performance_parameter") {
            row.parameter = inputs.eq(0).val();
            row.value = inputs.eq(1).val();
        }

        if (row.parameter || row.value) {
            rows.push(row);
        }
    });

    return rows;
}
$(document).off("click", "#save-offer").on("click", "#save-offer", function () {
    save_offer();
});
function save_offer() {

    console.log("🔥 SAVE STARTED");

    let doc = {
        doctype: "Product Offer Details",

        // CORE FIELDS
        customer_name: $("#customer_name").val() || "",
        product: $("#product_name").val() || "",
        product_name: $("#product_name").val() || "",
        offer_no: $("#offer_no").val() || "",
        // 🔥 ADD THIS
        layout_option: $("#layout_option").val() || "",
        // 🔥 CAPTURE OTHER CHARGES & PAYMENT TERMS
        other_charges: $("#other_charges").val() || "",
        payment_terms: $("#payment_terms").val() || "",

        // 🔥 REQUIRED FIELDS (FIX YOUR ERROR)
        salutation: $("#salutation").val() || "",
        date: $("#date").val() || frappe.datetime.get_today(),
      contact_name: $("#contact_name").val() || "",
      offered_amount: parseFloat($("#offered_amount").val()) || 0
    };

    console.log("📦 FINAL DOC:", doc);

    frappe.call({
        method: "frappe.client.insert",
        args: { doc },

        callback: function (r) {

            console.log("🔥 RESPONSE:", r);

            if (r.exc) {
                console.error("❌ ERROR:", r);
                frappe.msgprint("❌ Save failed");
                return;
            }

            frappe.msgprint("✅ Saved Successfully");
        }
    });
}
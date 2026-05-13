
/* ================= RFQ ================= */
// ✅ GLOBAL FUNCTION (put at top of JS file)
window.open_rfq_detail = function(rfq_name) {

    console.log("OPEN RFQ RAW:", rfq_name);

    load_rfq_detail_view(rfq_name);
};
window.create_rfq_from_lead = function(lead_name) {

    // store selected lead globally
    window.selected_lead_for_rfq = lead_name;

    // open your custom RFQ page (NOT frappe form)
    load_view("new-rfq");
};

function load_new_rfq() {

    $("#dynamic-content").html(`
        <div class="top-header">
            <span class="page-title">Register New RFQ</span>
        </div>

        <div class="form-wrapper">
            <div class="form-card">

                <div class="card-header">
                    <div class="card-title">Register New RFQ</div>
                </div>

                <div class="form-grid">

                    <div class="field-grp">
                        <label>Linked Lead *</label>
                        <select id="rfq-lead" class="custom-input"></select>
                    </div>

                    <div class="field-grp">
                        <label>Customer Name</label>
                        <input id="rfq-cust" class="custom-input" readonly />
                    </div>

                    <div class="field-grp">
                        <label>RFQ Reference *</label>
                        <input id="rfq-ref" class="custom-input"/>
                    </div>

                    <div class="field-grp">
                        <label>RFQ Type *</label>
                        <select id="rfq-type" class="custom-input">
                            <option>New</option>
                            <option>Revised</option>
                            <option>Amendment</option>
                        </select>
                    </div>

                    <div class="field-grp">
                        <label>Received Date *</label>
                        <input type="date" id="rfq-date" class="custom-input"/>
                    </div>

                    <div class="field-grp">
                        <label>Submission Deadline *</label>
                        <input type="date" id="rfq-deadline" class="custom-input"/>
                    </div>

                    <div class="field-grp">
                        <label>Product *</label>
                      <select id="rfq-product" class="custom-input"></select>
                    </div>

                    <div class="field-grp">
                        <label>Estimated Value</label>
                        <input type="number" id="rfq-value" class="custom-input"/>
                    </div>

                </div>

                <div class="field-grp full-width">
                    <label>Scope *</label>
                    <textarea id="rfq-scope" class="custom-input"></textarea>
                </div>

                <!-- 📎 ATTACH FIELD -->
                <div style="margin-top:20px;">
                    <label>RFQ Document Attachment</label>
                    <input type="file" id="rfq-file" class="custom-input"/>
                    <div id="rfq-file-name" style="font-size:12px;margin-top:5px;color:#64748b;"></div>
                </div>

                <div class="form-actions">
                    <button class="btn-onerieco-primary" id="save-rfq">Register RFQ</button>
                    <button class="btn-onerieco-outline" onclick="load_view('rfq')">Cancel</button>
                </div>

            </div>
        </div>
    `);

    load_leads_for_rfq();
    bind_rfq_filter_events();
    load_items_for_rfq();
    bind_rfq_events();
}

// ✅ NEW RFQ BUTTON CLICK
// ✅ NEW RFQ BUTTON → LOAD CUSTOM UI
$(document).off("click", "#new-rfq-btn").on("click", "#new-rfq-btn", function () {

    // 👉 stay inside your OneRIECO layout
    load_view("new-rfq");

});
function load_items_for_rfq() {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Item",
            fields: ["name", "item_name"],
            limit_page_length: 100
        },
        callback: function (r) {

            let html = `<option value="">Select Item</option>`;

            (r.message || []).forEach(d => {
                html += `
                    <option value="${d.name}">
                        ${d.name} · ${d.item_name || ''}
                    </option>`;
            });

            $("#rfq-product").html(html);
        }
    });
}

function load_leads_for_rfq() {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Lead",
            fields: ["name", "company_name"],
             filters: {
                qualification_status: "Qualified"   // ✅ FILTER ADDED
            },
            order_by: "creation desc"
        },
        callback: function(r) {

            let html = `<option value="">Select Lead</option>`;

            (r.message || []).forEach(d => {
                html += `
                    <option value="${d.name}" data-cust="${d.company_name}">
                        ${d.name} · ${d.company_name || ''}
                    </option>`;
            });

            $("#rfq-lead").html(html);

            // ✅ AUTO-FILL LEAD HERE (correct place)
            if (window.selected_lead_for_rfq) {

                $("#rfq-lead")
                    .val(window.selected_lead_for_rfq)
                    .trigger("change");

                console.log("Auto-selected Lead:", window.selected_lead_for_rfq);

                // clear after use
                window.selected_lead_for_rfq = null;
            }
        }
    });
}

$(document).on("change", "#rfq-file", function () {

    let file = this.files[0];

    if (file) {
        $("#rfq-file-name").text("Selected: " + file.name);
    }
});
function bind_rfq_events() {

    // REMOVE OLD
    $(document).off("click", "#save-rfq");

    // ADD NEW (delegated binding)
    $(document).on("click", "#save-rfq", function () {

        let file = $("#rfq-file")[0].files[0];

        let doc = {
            doctype: "Customer RFQ",
            lead: $("#rfq-lead").val(),
            customer_name: $("#rfq-cust").val(),
            rfq_reference: $("#rfq-ref").val(),
            rfq_type: $("#rfq-type").val(),
            received_date: $("#rfq-date").val(),
            submission_deadline: $("#rfq-deadline").val(),
            product: $("#rfq-product").val(),  // ✅ ITEM LINK
            estimated_value: $("#rfq-value").val(),
            scope: $("#rfq-scope").val()
        };

        // ✅ VALIDATION
        if (!doc.lead || !doc.rfq_reference || !doc.received_date || !doc.product) {
            frappe.msgprint("Please fill all required fields");
            return;
        }

        // ================= FILE UPLOAD =================
        if (file) {

            let formData = new FormData();
            formData.append("file", file);
            formData.append("is_private", 1);

            $.ajax({
                url: "/api/method/upload_file",
                type: "POST",
                data: formData,
                processData: false,
                contentType: false,

                // ✅ ADD THIS LINE (CRITICAL FIX)
                headers: {
                    "X-Frappe-CSRF-Token": frappe.csrf_token
                },

                success: function (res) {

                    console.log("Upload Success:", res);

                    doc.rfq_document_attachment = res.message.file_url;

                    save_rfq_doc(doc);
                },

                error: function (err) {
                    console.error("Upload Error:", err);
                    frappe.msgprint("File upload failed. Check console.");
                }
            });

        } else {
            save_rfq_doc(doc);
        }
    });
}

function load_rfq_filters() {

    // Industry
    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Industry Type",
            fields: ["name"]
        },
        callback: function(r) {

            let html = `<option value="">All Industries</option>`;

            (r.message || []).forEach(d => {
                html += `<option value="${d.name}">${d.name}</option>`;
            });

            $("#rfq-industry-filter").html(html);
        }
    });
}
function bind_rfq_filter_events() {

    // 🔍 SEARCH (live typing)
    $(document).off("keyup", "#rfq-search").on("keyup", "#rfq-search", function () {
        load_rfq_data();
    });

    // 📊 STATUS FILTER
    $(document).off("change", "#rfq-status-filter").on("change", "#rfq-status-filter", function () {
        load_rfq_data();
    });

    // 🏭 INDUSTRY FILTER
    $(document).off("change", "#rfq-industry-filter").on("change", "#rfq-industry-filter", function () {
        load_rfq_data();
    });

    // 🧩 TAB FILTER (VERY IMPORTANT - YOU MISSED THIS)
    $(document).off("click", ".tab").on("click", ".tab", function () {

        $(".tab").removeClass("active");
        $(this).addClass("active");

        let status = $(this).data("status");

        // sync with dropdown
        $("#rfq-status-filter").val(status || "");

        load_rfq_data();
    });
}
function load_rfq_data() {
    
    let filters = [];
    let or_filters = [];

    let search = $("#rfq-search").val();
    let status = $("#rfq-status-filter").val();
    let industry = $("#rfq-industry-filter").val();

    // ✅ STATUS FILTER
    if (status) {
        filters.push(["status", "=", status]);
    }

    // ✅ SEARCH
    if (search) {
        or_filters = [
            ["name", "like", `%${search}%`],
            ["customer_name", "like", `%${search}%`],
            ["rfq_reference", "like", `%${search}%`]
        ];
    }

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
                "rfq_document_attachment",
                "status"
            ],
            filters: filters,
            or_filters: or_filters,
            order_by: "creation desc"
        },
        callback: function(r) {

            let data = r.message || [];
            

            // 🔥 INDUSTRY FROM LEAD
            let leads = [...new Set(data.map(d => d.lead).filter(Boolean))];

            if (leads.length) {

                frappe.call({
                    method: "frappe.client.get_list",
                    args: {
                        doctype: "Lead",
                        fields: ["name", "industry"],
                        filters: { name: ["in", leads] }
                    },
                    callback: function(res) {

                        let map = {};
                        (res.message || []).forEach(l => {
                            map[l.name] = l.industry;
                        });

                        data.forEach(d => d.industry = map[d.lead]);

                        // ✅ INDUSTRY FILTER
                        if (industry) {
                            data = data.filter(d => d.industry === industry);
                        }

                        render_rfq_table(data);
                    }
                });

            } else {
                render_rfq_table(data);
            }
        }
    });
}
function render_rfq_table(data) {

    if (!data.length) {
        $("#rfq-table").html(`<div style="padding:20px;">No RFQs Found</div>`);
        return;
    }

    let html = `
    <table class="data-table">
        <thead>
            <tr>
                <th>RFQ ID</th>
                <th>Customer</th>
                <th>Reference</th>
                <th>Industry</th>
                <th>Status</th>
                <th>Deadline</th>
                <th>Value</th>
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

            <td><b>${d.customer_name || '-'}</b></td>

            <td>${d.rfq_reference || '-'}</td>

            <td>${d.industry || '-'}</td>

            <td style="color:green; font-weight:bold;">
    ${d.status}
</td>

            <td style="color:${is_deadline_close(d.submission_deadline) ? '#ef4444' : '#64748b'}">
                ${d.submission_deadline || '-'}
            </td>

            <td>₹${d.estimated_value || 0}</td>

            <td>
                ${d.rfq_document_attachment 
                    ? `<a href="${d.rfq_document_attachment}" target="_blank">📎</a>` 
                    : '-'}
            </td>
            <td>
            ${get_rfq_action(d)}
            </td>


        </tr>`;
    });

    $("#rfq-table").html(html + "</tbody></table>");
}
function update_rfq_sidebar_count() {

    frappe.call({
        method: "frappe.client.get_count",
        args: {
            doctype: "Customer RFQ"
        },
        callback: function(r) {

            let count = r.message || 0;

            //  WAIT until sidebar exists
            let interval = setInterval(() => {

                if ($(".rfq-count").length) {

                    $(".rfq-count").text(count);

                    clearInterval(interval); // stop loop
                }

            }, 200);
        }
    });
}
setTimeout(() => {
    update_rfq_sidebar_count();
}, 500);






function load_rfq_detail_view(rfq_name) {

    console.log("RFQ DETAIL FUNCTION:", rfq_name);

    if (!rfq_name) {
        $("#dynamic-content").html(`
            <div style="padding:20px;color:red;">
                No RFQ selected. Please open from RFQ list.
            </div>
        `);
        return;
    }

    $("#dynamic-content").html(`
        <div style="padding:20px;">
            Loading RFQ details...
        </div>
    `);

    frappe.call({
        method: "frappe.client.get",
        args: {
            doctype: "Customer RFQ",
            name: rfq_name
        },
        callback: function(r) {

            console.log("RFQ RESPONSE:", r);

            if (!r.message) {
                $("#dynamic-content").html(`
                    <div style="padding:20px;color:red;">
                        RFQ not found: ${rfq_name}
                    </div>
                `);
                return;
            }

            render_rfq_detail(r.message);
        },

        error: function(err) {
            console.error("RFQ LOAD ERROR:", err);

            $("#dynamic-content").html(`
                <div style="padding:20px;color:red;">
                    Error loading RFQ. Check console.
                </div>
            `);
        }
    });
}
// $(document).off("click", ".rfq-link").on("click", ".rfq-link", function () {

//     let rfq_name = $(this).data("name");

//     console.log("Opening RFQ:", rfq_name);

//     window.current_rfq = rfq_name;

//     load_view("rfq-detail");
// });

function render_rfq_detail(d) {

    let rfq = d.name || "-";
    let customer = d.customer_name || "-";
    let reference = d.rfq_reference || "-";
    let type = d.rfq_type || "-";
    let received = d.received_date || "-";
    let deadline = d.submission_deadline || "-";
    let value = d.estimated_value || 0;
    let product = d.product || "-";
    let attachment = d.rfq_document_attachment || "";
    let status = d.status || "Open";

    // STATUS COLOR
    let status_color = {
        "Open": "#64748b",
        "Under Review": "#f59e0b",
        "Accepted": "#16a34a",
        "No-Bid": "#ef4444"
    }[status] || "#64748b";

    // 🔵 PROGRESS TRACKER (STATIC LIKE YOUR UI)
    let progress = `
    <div style="display:flex; align-items:center; gap:20px;">
        ${step("Registered")}
        ${line()}
        ${step("Feasibility OK")}
        ${line()}
        ${step("Clarifications")}
        ${line()}
        ${step("Bid Decision")}
        ${line()}
        ${step("Offer Initiated")}
    </div>
    `;

    function step(label) {
        return `
        <div style="text-align:center; background:#dcfce7; padding:12px 20px; border-radius:10px;">
            <div style="font-weight:700; color:#166534;">✔</div>
            <div style="font-size:12px;">${label}</div>
        </div>`;
    }

    function line() {
        return `<div style="height:2px; flex:1; background:#22c55e;"></div>`;
    }

    let html = `
    <div style="padding:20px;">

        <!-- HEADER -->
        <div class="top-header">
            <div>
                <span class="page-title">RFQ Detail — ${rfq}</span>
                <span class="fy-tag">FY 2025-26</span>
            </div>

            <div>
                <span class="badge-status" style="background:${status_color}">
                    ${status}
                </span>
            </div>
        </div>

        <!-- PROGRESS -->
        <div class="form-card" style="margin:20px 0;">
            <div class="card-header">RFQ Progress Tracker</div>
            <div style="padding:20px;">
                ${progress}
            </div>
        </div>

        <div class="grid-2">

            <!-- LEFT -->
            <div class="form-card">
                <div class="card-header">RFQ Information</div>

                <div style="padding:20px;">
                    <table class="data-table">
                        <tr><td>Customer</td><td><b>${customer}</b></td></tr>
                        <tr><td>RFQ Ref</td><td>${reference}</td></tr>
                        <tr><td>RFQ Type</td><td>${type}</td></tr>
                        <tr><td>Product</td><td>${product}</td></tr>
                        <tr><td>Received</td><td>${received}</td></tr>
                        <tr>
                            <td>Deadline</td>
                            <td style="color:${is_deadline_close(deadline) ? '#ef4444' : '#111'};">
                                ${deadline}
                            </td>
                        </tr>
                        <tr><td>Value</td><td><b>₹${value}</b></td></tr>
                        <tr>
                            <td>Document</td>
                            <td>
                                ${attachment ? `<a href="${attachment}" target="_blank">📎 View</a>` : '-'}
                            </td>
                        </tr>
                    </table>
                </div>
            </div>

            <!-- RIGHT -->
            <div class="form-card">
                <div class="card-header">Clarification Log</div>

                <div style="padding:20px;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Ref</th>
                                <th>Query</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                           
                        </tbody>
                    </table>
                </div>
            </div>

        </div>

        <!-- SCOPE -->
        <div class="form-card" style="margin-top:20px;">
            <div class="card-header">Technical Scope</div>
            <div style="padding:20px;">
                ${d.scope || "No scope provided"}
            </div>
        </div>

        <!-- TIMELINE -->
        <div class="form-card" style="margin-top:20px;">
            <div class="card-header">Activity Timeline</div>
            <div style="padding:20px; font-size:13px;">
                <div>✔ RFQ Created</div>
                <div>✔ Under Review</div>
                <div>✔ Offer Initiated</div>
            </div>
        </div>

    </div>
    `;

    $("#dynamic-content").html(html);
}

function save_rfq_doc(doc) {

    frappe.call({
        method: "frappe.client.insert",
        args: { doc: doc },
        callback: function (r) {

            if (!r.exc) {
                frappe.show_alert({
                    message: "RFQ Saved Successfully",
                    indicator: "green"
                });
                update_rfq_sidebar_count();

                load_view("rfq");
            }
        },
        error: function(err) {
            console.error("RFQ Save Error:", err);
            frappe.msgprint("Error while saving RFQ. Check console.");
        }
    });
}


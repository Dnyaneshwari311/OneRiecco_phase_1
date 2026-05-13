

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

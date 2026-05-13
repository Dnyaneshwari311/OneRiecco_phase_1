
function load_workflow_page() {

    $("#dynamic-content").html(`

        <div class="top-header">
            <div>
                <span class="page-title">Offer Workflow</span>
                <span class="fy-tag">FY 2026-27</span>
            </div>
        </div>

        <div class="form-wrapper">

            <!-- FILTER -->
            <div class="filter-bar" style="margin-bottom:20px">
                <span style="font-size:13px;color:var(--text-muted);flex-shrink:0">
                    Viewing offer:
                </span>
                <select id="offer-select" style="width:280px"></select>
            </div>

            <div class="grid-2">

                <!-- LEFT -->
                <div>
                    <div class="card" style="margin-bottom:14px">
                        <div class="card-header">
                            <div class="card-title">Approval Workflow Progress</div>
                            <span class="badge badge-amber" id="wf-stage-badge"></span>
                        </div>
                        <div class="card-body" id="wf-steps-container"></div>
                    </div>
                </div>

                <!-- RIGHT -->
                <div>

                    <!-- SUMMARY -->
                    <div class="card" style="margin-bottom:14px">
                        <div class="card-header">
                            <div class="card-title">Offer Summary</div>
                        </div>
                        <div class="card-body">
                            <table class="info-table" id="wf-summary-table"></table>
                        </div>
                    </div>

                    <!-- DEVIATIONS -->
                    <div class="card" style="margin-bottom:14px">
                        <div class="card-header">
                            <div class="card-title">Deviations Requiring Approval</div>
                            <span class="badge badge-red" id="wf-dev-badge"></span>
                        </div>
                        <div class="card-body" id="wf-deviations-content"></div>
                    </div>

                    <!-- TIMELINE -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">Internal Activity Log</div>
                        </div>
                        <div class="card-body">
                            <div class="timeline" id="wf-timeline"></div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    `);

    load_offers_dropdown();
}


function load_offers_dropdown() {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Product Offer Details",
            fields: ["name", "customer_name", "product_name", "date"],
            order_by: "creation desc",
            limit_page_length: 100
        },
        callback: function(r) {

            let data = r.message || [];
            let options = '';

            data.forEach(d => {
                options += `
                    <option value="${d.name}">
                        ${d.name} — ${d.customer_name || ''} — ${d.product_name || ''}
                    </option>
                `;
            });

            $("#offer-select").html(options);

            if (data.length) {
                render_workflow(data[0].name);
            }
        }
    });

    $(document).on("change", "#offer-select", function () {
        render_workflow(this.value);
    });
}
function render_workflow(name) {

    frappe.call({
        method: "frappe.client.get",
        args: {
            doctype: "Product Offer Details",
            name: name
        },
        callback: function(res) {

            let doc = res.message;

            render_summary(doc);
            render_workflow_steps(doc);
            render_deviations(doc);
            render_timeline(doc.name);
        }
    });
}
function render_workflow_steps(doc) {

    let flow = [
        "Draft",
        "Open",
        "Under Review",
        "Approved",
        "Submitted",
        "Accepted"
    ];

    let current = doc.workflow_state || "Draft";

    let index = flow.indexOf(current);
    if (index === -1) index = 0;

    $("#wf-stage-badge").text(`Stage ${index + 1} of ${flow.length}`);

    let html = '';

    flow.forEach((s, i) => {

        let icon = "○";
        let color = "#94a3b8";

        if (i < index) {
            icon = "✔";
            color = "#16a34a";
        } else if (i === index) {
            icon = "●";
            color = "#2563eb";
        }

        html += `
            <div style="margin-bottom:10px; color:${color}; font-weight:600;">
                ${icon} ${s}
            </div>
        `;
    });

    $("#wf-steps-container").html(html);
}
function render_summary(doc) {

    $("#wf-summary-table").html(`
        <tr><td>Customer</td><td><strong>${doc.customer_name || '-'}</strong></td></tr>
        <tr><td>Product</td><td>${doc.product_name || '-'}</td></tr>
        <tr><td>Offer No</td><td>${doc.name}</td></tr>
        <tr><td>Date</td><td>${doc.date || '-'}</td></tr>
        <tr><td>Contact</td><td>${doc.contact_name || '-'}</td></tr>
    `);
}
function render_deviations(doc) {

    let deviations = [];

    if (!doc.contact_name) {
        deviations.push("Contact person missing");
    }

    if (!doc.customer_name) {
        deviations.push("Customer not selected");
    }

    if (!deviations.length) {
        $("#wf-deviations-content").html("No deviations");
        $("#wf-dev-badge").text("0");
        return;
    }

    let html = deviations.map(d => `<div class="dev-item">${d}</div>`).join("");

    $("#wf-deviations-content").html(html);
    $("#wf-dev-badge").text(deviations.length + " Deviations");
}
function render_timeline(name) {

    frappe.call({
        method: "frappe.client.get_list",
        args: {
            doctype: "Comment",
            filters: {
                reference_doctype: "Product Offer Details",
                reference_name: name
            },
            fields: ["content", "owner", "creation"],
            order_by: "creation desc"
        },
        callback: function(r) {

            let html = '';

            (r.message || []).forEach(c => {

                html += `
                    <div class="tl-item">
                        <div class="tl-dot">✔</div>
                        <div class="tl-body">
                            <div class="tl-title">${c.content}</div>
                            <div class="tl-time">
                                ${c.owner} · ${frappe.datetime.str_to_user(c.creation)}
                            </div>
                        </div>
                    </div>
                `;
            });

            $("#wf-timeline").html(html || "No activity");
        }
    });
}
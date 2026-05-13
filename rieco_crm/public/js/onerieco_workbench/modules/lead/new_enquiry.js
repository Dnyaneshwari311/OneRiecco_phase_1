

// =====================
// NEW ENQUIRY PAGE
// =====================

function load_new_enquiry_page() {

    // GUARD
    if ($("#save_enquiry_btn").length > 0) {
        return;
    }

    $("#dynamic-content").html(`

        <div class="top-header">
            <div>
                <span class="page-title">Create New Enquiry</span>
                <span class="fy-tag">FY 2026-27</span>
            </div>

            <div class="user-profile">
                <span class="avatar">U</span>
                <span class="user-text">${frappe.session.user}</span>
            </div>
        </div>

        <div class="form-wrapper">

            <div class="form-card">

                <div class="card-header">
                    <span>Enquiry Information</span>
                </div>

                <div class="form-grid">

                    <!-- CUSTOMER -->
                    <div class="field-grp">
                        <label>Customer Name *</label>
                        <input type="text" id="lead_name" class="custom-input">
                    </div>

                    <!-- COMPANY -->
                    <div class="field-grp">
                        <label>Company Name *</label>
                        <input type="text" id="company_name" class="custom-input">
                    </div>

                    <!-- MOBILE -->
                    <div class="field-grp">
                        <label>Contact Number *</label>
                        <input type="text" id="mobile_no" class="custom-input">
                    </div>

                    <!-- EMAIL -->
                    <div class="field-grp">
                        <label>Email ID *</label>
                        <input type="email" id="email_id" class="custom-input">
                    </div>

                    <!-- LEAD TYPE -->
                    <div class="field-grp">
                        <label>Lead Type *</label>

                        <select id="custom_lead_type" class="custom-input">

                            <option value="">Select</option>

                            <option value="Marketing Generated Lead">
                                Marketing Generated Lead
                            </option>

                            <option value="Sales Generated Lead">
                                Sales Generated Lead
                            </option>

                        </select>
                    </div>

                    <!-- TERRITORY -->
                    <div class="field-grp">
                        <label>Territory *</label>

                        <select id="territory" class="custom-input">
                            <option value="">Loading...</option>
                        </select>
                    </div>

                    <!-- SOURCE -->
                    <div class="field-grp">
                        <label>Lead Source *</label>

                        <select id="source" class="custom-input">
                            <option value="">Loading...</option>
                        </select>
                    </div>

                    <!-- SALES PERSON -->
                    <div class="field-grp" id="lead_owner_wrapper" style="display:none;">

                        <label>Assigned Sales Person</label>

                        <select id="lead_owner" class="custom-input">
                            <option value="">Select Sales Person</option>
                        </select>

                    </div>

                    <!-- REGIONAL MANAGER -->
                    <div class="field-grp">
                        <div id="rm_wrapper"></div>
                    </div>

                    <!-- STATUS -->
                    <div class="field-grp">
                        <label>Status</label>

                        <input
                            type="text"
                            value="Lead"
                            class="custom-input"
                            readonly
                        >
                    </div>

                </div>

                <!-- REQUIREMENT -->
                <div class="full-width">

                    <div class="field-grp">

                        <label>Product / Requirement *</label>

                        <textarea
                            id="notes"
                            rows="5"
                            class="custom-input"
                        ></textarea>

                    </div>

                </div>

                <!-- ACTIONS -->
                <div class="form-actions">

                    <button
                        type="button"
                        class="btn-onerieco-primary"
                        id="save_enquiry_btn"
                    >
                        Save Enquiry
                    </button>

                    <button
                        type="button"
                        class="btn-onerieco-outline"
                        id="reset_enquiry_btn"
                    >
                        Reset
                    </button>

                </div>

            </div>

        </div>

    `);

    // =====================
    // INIT CONTROLS
    // =====================

    window.rm_control = null;
    window.reporting_manager_control = null;

    load_territories();
    load_lead_sources();
    load_sales_users();
    init_regional_manager_link();
    apply_role_defaults();


    // =====================
    // SAVE BUTTON EVENT
    // =====================

    $("#save_enquiry_btn").off("click").on("click", function (e) {

        e.preventDefault();
        e.stopPropagation();

        console.log("SAVE BUTTON CLICKED");

        let regional_manager = "";

        if (window.rm_control) {
            regional_manager = window.rm_control.get_value() || "";
        }

        let doc = {

            doctype: "Lead",

            lead_name: $.trim($("#lead_name").val()),

            company_name: $.trim($("#company_name").val()),

            mobile_no: $.trim($("#mobile_no").val()),

            email_id: $.trim($("#email_id").val()),

            custom_lead_type: $("#custom_lead_type").val(),

            territory: $("#territory").val(),

            source: $("#source").val(),

            custom_regional_manager: regional_manager,

            status: "Lead"
        };

        // REQUIREMENT
        let notes = $.trim($("#notes").val());

        if (notes) {
            doc.custom_requirement = notes;
        }

        // SALES PERSON
        let lead_owner = $("#lead_owner").val();

        if (lead_owner) {
            doc.lead_owner = lead_owner;
        }

        console.log("FINAL DOC => ", doc);

        // VALIDATION
        try {

            validate_enquiry(doc);

        } catch (err) {

            frappe.msgprint({
                title: "Validation Error",
                indicator: "red",
                message: err.message
            });

            return;
        }

        // BUTTON LOADING
        $("#save_enquiry_btn")
            .prop("disabled", true)
            .html("Saving...");

        // INSERT LEAD
        frappe.call({

            method: "frappe.client.insert",

            args: {
                doc: doc
            },

            freeze: true,
            freeze_message: "Creating Lead...",

            callback: function (r) {

                console.log("SUCCESS => ", r);

                $("#save_enquiry_btn")
                    .prop("disabled", false)
                    .html("Save Enquiry");

                if (r.message) {

                    frappe.show_alert({
                        message: "Lead Created Successfully",
                        indicator: "green"
                    });

                    frappe.set_route(
                        "Form",
                        "Lead",
                        r.message.name
                    );
                }
            },

            error: function (err) {

                console.error("INSERT ERROR => ", err);

                $("#save_enquiry_btn")
                    .prop("disabled", false)
                    .html("Save Enquiry");

                frappe.msgprint({
                    title: "Server Error",
                    indicator: "red",
                    message: "Failed to create Lead"
                });
            }
        });

    });

}


// =====================
// ROLE DEFAULTS
// =====================

function apply_role_defaults() {

    frappe.call({

        method: "frappe.core.doctype.user.user.get_roles",

        args: {
            uid: frappe.session.user
        },

        callback: function(r) {

            var roles = r.message || [];

            // ADMIN
            if (
                roles.includes("Administrator") ||
                roles.includes("System Manager")
            ) {

                $("#custom_lead_type").html(
                    '<option value="">Select</option>' +
                    '<option value="Marketing Generated Lead">Marketing Generated Lead</option>' +
                    '<option value="Sales Generated Lead">Sales Generated Lead</option>'
                );

                $("#lead_owner_wrapper").show();

                return;
            }

            // REGIONAL MANAGER
            if (roles.includes("Regional Manager")) {

                $("#custom_lead_type").html(
                    '<option value="Marketing Generated Lead">Marketing Generated Lead</option>'
                );

                $("#custom_lead_type")
                    .val("Marketing Generated Lead")
                    .prop("disabled", true);

                $("#lead_owner_wrapper").show();

                return;
            }

            // MARKETING MANAGER
            if (roles.includes("Marketing Manager")) {

                $("#custom_lead_type").html(
                    '<option value="Marketing Generated Lead">Marketing Generated Lead</option>'
                );

                $("#custom_lead_type")
                    .val("Marketing Generated Lead")
                    .prop("disabled", true);

                $("#lead_owner_wrapper").hide();

                $("#lead_owner").val("");

                return;
            }

            // SALES PERSON
            if (
                roles.includes("Sales Person") ||
                roles.includes("Sales Engineer")
            ) {

                $("#custom_lead_type").html(
                    '<option value="Sales Generated Lead">Sales Generated Lead</option>'
                );

                $("#custom_lead_type")
                    .val("Sales Generated Lead")
                    .prop("disabled", true);

                $("#lead_owner_wrapper").hide();

                $("#lead_owner").val("");

                return;
            }
        }
    });
}


// =====================
// LOAD TERRITORIES
// =====================

function load_territories() {

    frappe.call({

        method: "frappe.client.get_list",

        args: {
            doctype: "Territory",
            fields: ["name"],
            limit_page_length: 500
        },

        callback: function(r) {

            let html =
                '<option value="">Select Territory</option>';

            (r.message || []).forEach(function(row) {

                html +=
                    `<option value="${row.name}">
                        ${row.name}
                    </option>`;
            });

            $("#territory").html(html);
        }
    });
}


// =====================
// LOAD LEAD SOURCES
// =====================

function load_lead_sources() {

    frappe.call({

        method: "frappe.client.get_list",

        args: {
            doctype: "Lead Source",
            fields: ["name"],
            limit_page_length: 500
        },

        callback: function(r) {

            let html =
                '<option value="">Select Source</option>';

            (r.message || []).forEach(function(row) {

                html +=
                    `<option value="${row.name}">
                        ${row.name}
                    </option>`;
            });

            $("#source").html(html);
        }
    });
}


// =====================
// LOAD SALES USERS
// =====================

function load_sales_users() {

    frappe.call({

        method: "rieco_crm.api.lead.get_sales_users",

        callback: function(r) {

            let html =
                '<option value="">Select Sales Person</option>';

            (r.message || []).forEach(function(user) {

                html +=
                    `<option value="${user.name}">
                        ${user.full_name}
                    </option>`;
            });

            $("#lead_owner").html(html);
        }
    });
}


// =====================
// REGIONAL MANAGER LINK
// =====================

function init_regional_manager_link() {

    let wrapper = $("#rm_wrapper");

    wrapper.empty();

    window.rm_control = frappe.ui.form.make_control({

        parent: wrapper[0],

        df: {

            fieldtype: "Link",

            fieldname: "custom_regional_manager",

            label: "Regional Manager",

            options: "User",

            get_query: function() {

                return {
                    query: "rieco_crm.api.lead.get_regional_managers",

                    filters: {
                        territory: $("#territory").val()
                    }
                };
            }
        },

        render_input: true
    });

    window.rm_control.refresh();
}


// =====================
// TERRITORY CHANGE
// =====================

$(document).off("change", "#territory");

$(document).on("change", "#territory", function() {

    if (window.rm_control) {

        window.rm_control.set_value("");

        window.rm_control.refresh();
    }
});


// =====================
// VALIDATION
// =====================

function validate_enquiry(doc) {

    let required = [

        "lead_name",
        "company_name",
        "mobile_no",
        "email_id",
        "custom_lead_type",
        "territory",
        "source"
    ];

    required.forEach(function(field) {

        if (!doc[field]) {

            throw new Error(
                field.replaceAll("_", " ") +
                " is mandatory"
            );
        }
    });

    // EMAIL
    let email_regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email_regex.test(doc.email_id)) {

        throw new Error("Invalid Email ID");
    }

    // MOBILE
    let mobile_regex =
        /^[0-9]{10}$/;

    if (!mobile_regex.test(doc.mobile_no)) {

        throw new Error(
            "Contact Number must be exactly 10 digits"
        );
    }
}


// =====================
// RESET BUTTON
// =====================

$(document).off("click", "#reset_enquiry_btn");

$(document).on("click", "#reset_enquiry_btn", function() {

    $("#lead_name").val("");

    $("#company_name").val("");

    $("#mobile_no").val("");

    $("#email_id").val("");

    $("#territory").val("");

    $("#source").val("");

    $("#lead_owner").val("");

    $("#notes").val("");

    if (window.rm_control) {
        window.rm_control.set_value("");
    }

    apply_role_defaults();
});




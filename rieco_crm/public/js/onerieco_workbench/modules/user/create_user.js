// ==============================
// LOAD USER CREATION PAGE
// ==============================
function load_user_creation_page(user_name = null) {

    $("#dynamic-content").html(`

        <div class="rieco-page">

            <div class="rieco-page-header">
                <h2>Create Custom User</h2>
                <p>Create new user from dashboard</p>
            </div>

            <div class="rieco-card">

                <div class="row">

                    <div class="col-md-6 mb-4">

                        <label>Email <span class="req">*</span></label>

                        <input type="email"
                            id="custom_email"
                            class="form-control"
                            placeholder="Enter Email">

                    </div>

                    <div class="col-md-6 mb-4">

                        <label>Username</label>

                        <input type="text"
                            id="custom_username"
                            class="form-control"
                            placeholder="Enter Username">

                    </div>

                    <div class="col-md-6 mb-4">

                        <label>Full Name <span class="req">*</span></label>

                        <input type="text"
                            id="custom_full_name"
                            class="form-control"
                            placeholder="Enter Full Name">

                    </div>

                    <div class="col-md-6 mb-4">

                        <label>Company Name <span class="req">*</span></label>

                        <input type="text"
                            id="custom_company_name"
                            class="form-control"
                            placeholder="Enter Company Name">

                    </div>

                    <div class="col-md-6 mb-4">

                        <label>Mobile No</label>

                        <input type="text"
                            id="custom_mobile_no"
                            class="form-control"
                            placeholder="Enter Mobile Number">

                    </div>

                    <div class="col-md-6 mb-4">

                        <label>Set New Password</label>

                        <div class="password-box">

                            <input type="password"
                                id="custom_password"
                                class="form-control"
                                placeholder="Enter Password">

                            <span class="toggle-pass">
                                <i class="fa fa-eye"></i>
                            </span>

                        </div>

                    </div>

                    <div class="col-md-12 mb-4">

                        <div class="form-check d-flex align-items-center gap-2">

                            <input type="checkbox"
                                class="form-check-input"
                                id="custom_internal_partner">

                            <label class="form-check-label mb-0"
                                for="custom_internal_partner">

                                Is Internal Channel Partner

                            </label>

                        </div>

                    </div>

                    <!-- ROLE SECTION -->
                    <div class="col-md-12 mb-4">

                        <label class="mb-3 d-block">
                            Assign Roles
                        </label>

                        <div class="role-checkboxes">

                            <div class="form-check role-item">

                                <input type="checkbox"
                                    class="form-check-input role-checkbox"
                                    value="Sales Engineer">

                                <label class="form-check-label">
                                    Sales Engineer
                                </label>

                            </div>

                            <div class="form-check role-item">

                                <input type="checkbox"
                                    class="form-check-input role-checkbox"
                                    value="Sales Manager">

                                <label class="form-check-label">
                                    Sales Manager
                                </label>

                            </div>

                            <div class="form-check role-item">

                                <input type="checkbox"
                                    class="form-check-input role-checkbox"
                                    value="Website Manager">

                                <label class="form-check-label">
                                    Website Manager
                                </label>

                            </div>

                            <div class="form-check role-item">

                                <input type="checkbox"
                                    class="form-check-input role-checkbox"
                                    value="Regional Manager">

                                <label class="form-check-label">
                                    Regional Manager
                                </label>

                            </div>

                            <div class="form-check role-item">

                                <input type="checkbox"
                                    class="form-check-input role-checkbox"
                                    value="Marketing Manager">

                                <label class="form-check-label">
                                    Marketing Manager
                                </label>

                            </div>

                        </div>

                    </div>

                    <div class="create-user-btn-wrapper">

                        <button class="btn btn-primary create-custom-user-btn">

                            <i class="fa fa-save"></i>
                            Create User

                        </button>

                    </div>

                </div>

            </div>

        </div>

    `);


    // ==============================
    // EDIT USER
    // ==============================
    if (user_name) {

        $(".rieco-page-header h2")
            .text("Update Custom User");

        $(".rieco-page-header p")
            .text("Update existing user");

        $(".create-custom-user-btn").html(`

            <i class="fa fa-save"></i>
            Update User

        `);

        frappe.call({

            method: "frappe.client.get",

            args: {
                doctype: "Custom User",
                name: user_name
            },

            callback: function(r) {

                let d = r.message;

                // ======================
                // SET VALUES
                // ======================
                $("#custom_email")
                    .val(d.email || "");

                $("#custom_username")
                    .val(d.username || "");

                $("#custom_full_name")
                    .val(d.first_name || "");

                $("#custom_company_name")
                    .val(d.company_name || "");

                $("#custom_mobile_no")
                    .val(d.mobile_no || "");

                $("#custom_internal_partner")
                    .prop(
                        "checked",
                        d.is_internal_channel_partner ? true : false
                    );

                // ======================
                // SET ROLES
                // ======================
                if (d.roles) {

                    d.roles.forEach(row => {

                        $(`.role-checkbox[value="${row.role}"]`)
                            .prop("checked", true);

                    });

                }

            }

        });

    }

    bind_create_user(user_name);
    bind_password_toggle();

}


// ==============================
// PASSWORD SHOW / HIDE
// ==============================
function bind_password_toggle() {

    $(".toggle-pass").off("click").on("click", function () {

        let field = $("#custom_password");

        if (field.attr("type") === "password") {

            field.attr("type", "text");

            $(this).html(`
                <i class="fa fa-eye-slash"></i>
            `);

        } else {

            field.attr("type", "password");

            $(this).html(`
                <i class="fa fa-eye"></i>
            `);
        }
    });
}


// ==============================
// CREATE / UPDATE USER
// ==============================
function bind_create_user(user_name = null) {

    $(".create-custom-user-btn").off("click").on("click", function () {

        let data = {

            email: $("#custom_email").val(),

            username: $("#custom_username").val(),

            first_name: $("#custom_full_name").val(),

            company_name: $("#custom_company_name").val(),

            mobile_no: $("#custom_mobile_no").val(),

            password: $("#custom_password").val(),

            is_internal_channel_partner:
                $("#custom_internal_partner").is(":checked") ? 1 : 0
        };


        // ======================
        // VALIDATION
        // ======================
        if (!data.email || !data.first_name || !data.company_name) {

            frappe.msgprint({

                title: __("Mandatory"),

                indicator: "red",

                message: __("Please fill mandatory fields")

            });

            return;
        }


        // ======================
        // GET SELECTED ROLES
        // ======================
        let selected_roles = [];

        $(".role-checkbox:checked").each(function () {

            selected_roles.push({
                role: $(this).val()
            });

        });


        // ======================
        // CREATE / UPDATE USER
        // ======================
        frappe.call({

            method: user_name
                ? "rieco_crm.api.user.update_custom_user"
                : "rieco_crm.api.user.create_custom_user",

            args: {

                user_name: user_name,

                data: {

                    email: data.email,

                    username: data.username,

                    first_name: data.first_name,

                    company_name: data.company_name,

                    mobile_no: data.mobile_no,

                    password: data.password,

                    is_internal_channel_partner:
                        data.is_internal_channel_partner,

                    roles: selected_roles
                }
            },

            freeze: true,

            freeze_message: user_name
                ? __("Updating User...")
                : __("Creating User..."),

            callback: function (r) {

                if (!r.exc) {

                    frappe.show_alert({

                        message: user_name
                            ? __("User Updated Successfully")
                            : __("User Created Successfully"),

                        indicator: "green"

                    });


                    // ======================
                    // AFTER UPDATE
                    // ======================
                    if (user_name) {

                        load_user_list_page();

                        return;
                    }


                    // ======================
                    // RESET FORM
                    // ======================
                    $("#custom_email").val("");

                    $("#custom_username").val("");

                    $("#custom_full_name").val("");

                    $("#custom_company_name").val("");

                    $("#custom_mobile_no").val("");

                    $("#custom_password").val("");

                    $("#custom_internal_partner")
                        .prop("checked", false);

                    $(".role-checkbox")
                        .prop("checked", false);

                }

            }

        });

    });

}
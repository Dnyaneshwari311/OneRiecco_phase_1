// =====================================
// USER LIST PAGE
// =====================================
function load_user_list_page() {

    $("#dynamic-content").html(`

<div class="rieco-page">

    <div class="rieco-page-header user-list-header">

        <div>
            <h2>User List</h2>
            <p>All created custom users</p>
        </div>

        <div class="user-list-actions">

            <div class="search-box">

                <i class="fa fa-search"></i>

                <input type="text"
                    id="user-search"
                    class="form-control"
                    placeholder="Search User...">

            </div>

            <button class="btn btn-primary add-user-btn">

                <i class="fa fa-plus"></i>
                New User

            </button>

        </div>

    </div>

    <div class="rieco-card">

        <div class="table-responsive">

            <table class="table table-bordered">

                <thead>

                    <tr>
                        <th>Email</th>
                        <th>Username</th>
                        <th>Full Name</th>
                        <th>Company</th>
                        <th>Mobile</th>
                        <th width="120">Action</th>
                    </tr>

                </thead>

                <tbody id="user-list-body">

                    <tr>
                        <td colspan="6" class="text-center">
                            Loading...
                        </td>
                    </tr>

                </tbody>

            </table>

        </div>

    </div>

</div>

    `);


    // =====================================
    // FETCH USERS
    // =====================================
    frappe.call({

        method: "frappe.client.get_list",

        args: {

            doctype: "Custom User",

            fields: [
                "name",
                "email",
                "username",
                "first_name",
                "company_name",
                "mobile_no"
            ],

            limit_page_length: 500
        },

        callback: function (r) {

            let rows = "";

            if (r.message && r.message.length) {

                r.message.forEach(user => {

                    rows += `

                        <tr>

                            <td>${user.email || ""}</td>

                            <td>${user.username || ""}</td>

                            <td>${user.first_name || ""}</td>

                            <td>${user.company_name || ""}</td>

                            <td>${user.mobile_no || ""}</td>

                            <td>

                                <button
                                    class="btn btn-sm btn-primary edit-user-btn"
                                    data-name="${user.name}"
                                >

                                    <i class="fa fa-edit"></i>

                                </button>

                            </td>

                        </tr>

                    `;
                });

            } else {

                rows = `

                    <tr>

                        <td colspan="6" class="text-center">
                            No Users Found
                        </td>

                    </tr>

                `;
            }

            $("#user-list-body").html(rows);

        }

    });

}



// =====================================
// EDIT USER FROM LIST
// =====================================
$(document)
    .off("click", ".edit-user-btn")
    .on("click", ".edit-user-btn", function () {

        let user_name = $(this).attr("data-name");

        $(".nav-item").removeClass("active");

        $('.nav-item[data-view="user-creation"]')
            .addClass("active");

        load_user_creation_page(user_name);

    });

     // =====================================
    // SEARCH USER
    // =====================================
    $(document)
        .off("keyup", "#user-search")
        .on("keyup", "#user-search", function () {

            let value = $(this).val().toLowerCase();

            $("#user-list-body tr").filter(function () {

                $(this).toggle(
                    $(this).text().toLowerCase().indexOf(value) > -1
                );

            });

        });


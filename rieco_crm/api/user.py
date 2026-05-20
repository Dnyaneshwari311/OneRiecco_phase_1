import frappe
import json


@frappe.whitelist()
def create_custom_user(data):

    # =========================
    # PARSE DATA
    # =========================
    if isinstance(data, str):
        data = json.loads(data)

    # =========================
    # CREATE CUSTOM USER
    # =========================
    custom_user = frappe.get_doc({

        "doctype": "Custom User",

        "email": data.get("email"),

        "username": data.get("username"),

        "first_name": data.get("first_name"),

        "company_name": data.get("company_name"),

        "mobile_no": data.get("mobile_no"),

        "new_password": data.get("password"),

        "is_internal_channel_partner":
            data.get("is_internal_channel_partner")
    })

    # =========================
    # ADD ROLES IN CUSTOM USER
    # =========================
    for r in data.get("roles", []):

        custom_user.append("roles", {
            "role": r.get("role")
        })

    custom_user.insert(ignore_permissions=True)

    # =========================
    # CREATE SYSTEM USER
    # =========================
    if not frappe.db.exists("User", data.get("email")):

        user = frappe.get_doc({

            "doctype": "User",

            "email": data.get("email"),

            "first_name": data.get("first_name"),

            "mobile_no": data.get("mobile_no"),

            "enabled": 1,

            "new_password": data.get("password")
        })

        user.insert(ignore_permissions=True)

    else:

        user = frappe.get_doc("User", data.get("email"))

    # =========================
    # ASSIGN CHECKED ROLES
    # =========================
    existing_roles = [d.role for d in user.roles]

    for r in data.get("roles", []):

        role = r.get("role")

        if role and role not in existing_roles:

            user.append("roles", {
                "role": role
            })

    user.save(ignore_permissions=True)

    frappe.db.commit()

    return {
        "message": "User Created Successfully"
    }
    
    
    
    
    
    
    
    


# ==============================
# UPDATE CUSTOM USER
# ==============================
@frappe.whitelist()
def update_custom_user(user_name, data):

    if isinstance(data, str):
        data = json.loads(data)

    # ==============================
    # GET DOC
    # ==============================
    doc = frappe.get_doc("Custom User", user_name)

    # ==============================
    # UPDATE FIELDS
    # ==============================
    doc.email = data.get("email")

    doc.username = data.get("username")

    doc.first_name = data.get("first_name")

    doc.company_name = data.get("company_name")

    doc.mobile_no = data.get("mobile_no")

    doc.is_internal_channel_partner = data.get(
        "is_internal_channel_partner"
    )


    # ==============================
    # PASSWORD
    # ==============================
    if data.get("password"):

        doc.password = data.get("password")


    # ==============================
    # CLEAR OLD ROLES
    # ==============================
    doc.set("roles", [])


    # ==============================
    # ADD NEW ROLES
    # ==============================
    for row in data.get("roles", []):

        doc.append("roles", {
            "role": row.get("role")
        })


    # ==============================
    # SAVE
    # ==============================
    doc.save(ignore_permissions=True)

    frappe.db.commit()

    return {
        "message": "User Updated Successfully"
    }
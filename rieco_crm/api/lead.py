import frappe

@frappe.whitelist()
@frappe.validate_and_sanitize_search_inputs
def get_regional_managers(doctype, txt, searchfield, start, page_len, filters):

    territory = filters.get("territory")

    if not territory:
        return []

    rms = frappe.get_all(
        "Region Assignment",
        filters={
            "territory": territory
        },
        fields=["regional_manager"]
    )

    rm_list = [d.regional_manager for d in rms]

    if not rm_list:
        return []

    users = frappe.get_all(
        "User",
        filters={
            "name": ["in", rm_list]
        },
        fields=["name", "full_name"]
    )

    return [
        (u.name, u.full_name)
        for u in users
    ]
    
    
    
    
    
    
# ==========================================
# GET SALES USERS
# ==========================================

@frappe.whitelist()
def get_sales_users():

    users = frappe.get_all(
        "Has Role",
        filters={
            "role": ["in", ["Sales Person", "Sales Engineer", "Marketing Manager", "Regional Manager"]]
        },
        fields=["parent"],
        distinct=True
    )

    user_list = []

    for row in users:

        user_doc = frappe.db.get_value(
            "User",
            row.parent,
            ["name", "full_name", "enabled"],
            as_dict=True
        )

        if user_doc and user_doc.enabled:

            user_list.append({
                "name": user_doc.name,
                "full_name": user_doc.full_name
            })

    return user_list

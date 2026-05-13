# import frappe

# def lead_permission_query(user):
#     if not user:
#         user = frappe.session.user

#     # Administrator (or System Manager) → see everything
#     if "Administrator" == user or "System Manager" in frappe.get_roles(user):
#         return ""

#     roles = frappe.get_roles(user)

#     # Sales Engineer → only assigned leads
#     if "Sales Engineer" in roles:
#         return f"`tabLead`.lead_owner = '{user}'"

#     # default fallback → restrict
#     return "`tabLead`.lead_owner = ''"

import frappe

def lead_permission_query(user):

    if not user:
        user = frappe.session.user

    roles = frappe.get_roles(user)

    # =========================
    # ADMIN / SYSTEM MANAGER
    # =========================
    if user == "Administrator" or "System Manager" in roles:
        return ""

    # =========================
    # REGIONAL MANAGER
    # =========================
    if "Regional Manager" in roles:
        return f"`tabLead`.custom_regional_manager = '{user}'"

    # =========================
    # MARKETING MANAGER
    # =========================
    if "Marketing Manager" in roles:
        return f"`tabLead`.owner = '{user}'"

    # =========================
    # SALES ENGINEER
    # =========================
    if "Sales Engineer" in roles:
        return f"`tabLead`.lead_owner = '{user}'"

    # =========================
    # NO ACCESS
    # =========================
    return "1=0"
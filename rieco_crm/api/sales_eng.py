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

# import frappe

# def lead_permission_query(user):

#     if not user:
#         user = frappe.session.user

#     roles = frappe.get_roles(user)

#     # =========================
#     # ADMIN / SYSTEM MANAGER
#     # =========================
#     if user == "Administrator" or "System Manager" in roles:
#         return ""

#     # =========================
#     # REGIONAL MANAGER
#     # =========================
#     if "Regional Manager" in roles:
#         return f"`tabLead`.custom_regional_manager = '{user}'"

#     # =========================
#     # MARKETING MANAGER
#     # =========================
#     if "Marketing Manager" in roles:
#         return f"`tabLead`.owner = '{user}'"

#     # =========================
#     # SALES ENGINEER
#     # =========================
#     if "Sales Engineer" in roles:
#         return f"`tabLead`.lead_owner = '{user}'"

#     # =========================
#     # NO ACCESS
#     # =========================
#     return "1=0"




# import frappe

# # =====================================================
# # LEAD
# # =====================================================

# def lead_permission_query(user):

#     if not user:
#         user = frappe.session.user

#     roles = frappe.get_roles(user)

#     # ==========================================
#     # ADMIN
#     # ==========================================
#     if user == "Administrator" or "System Manager" in roles:
#         return ""

#     conditions = []

#     # ==========================================
#     # SALES ENGINEER
#     # ==========================================
#     if "Sales Engineer" in roles:
#         conditions.append(f"`tabLead`.lead_owner = '{user}'")

#     # ==========================================
#     # REGIONAL MANAGER
#     # ==========================================
#     if "Regional Manager" in roles:
#         conditions.append(f"`tabLead`.custom_regional_manager = '{user}'")

#     # ==========================================
#     # MARKETING MANAGER
#     # ==========================================
#     if "Marketing Manager" in roles:
#         conditions.append(f"`tabLead`.owner = '{user}'")

#     # ==========================================
#     # SALES MANAGER
#     # ==========================================
#     if "Sales Manager" in roles:
#         conditions.append(f"`tabLead`.custom_sales_person = '{user}'")

#     # # ==========================================
#     # # ALSO OWN CREATED LEADS
#     # # ==========================================
#     # conditions.append(f"`tabLead`.owner = '{user}'")

#     # return "(" + " OR ".join(conditions) + ")"
#      # ==========================================
#     # CREATOR CAN SEE OWN
#     # ==========================================
#     conditions.append(f"""
#         `tabLead`.owner = '{user}'
#     """)

#     # ==========================================
#     # NO ACCESS
#     # ==========================================
#     if not conditions:
#         return "1=0"

#     return "(" + " OR ".join(conditions) + ")"




# # =====================================================
# # CUSTOMER RFQ
# # =====================================================

# def customer_rfq_permission_query(user):

#     if not user:
#         user = frappe.session.user

#     roles = frappe.get_roles(user)

#     # ==========================================
#     # ADMIN
#     # ==========================================
#     if user == "Administrator" or "System Manager" in roles:
#         return ""

#     return f"""
#         `tabCustomer RFQ`.lead IN (
#             SELECT name
#             FROM `tabLead`
#             WHERE
#                 owner = '{user}'
#                 OR lead_owner = '{user}'
#                 OR custom_regional_manager = '{user}'
#                 OR custom_sales_person = '{user}'
#         )
#     """

# # =====================================================
# # PRODUCT OFFER
# # =====================================================

# def product_offer_permission_query(user):

#     if not user:
#         user = frappe.session.user

#     roles = frappe.get_roles(user)

#     if user == "Administrator" or "System Manager" in roles:
#         return ""

#     return f"""
#         `tabProduct Offer Details`.owner = '{user}'
#     """

# # =====================================================
# # SALES ORDER
# # =====================================================

# def sales_order_permission_query(user):

#     if not user:
#         user = frappe.session.user

#     roles = frappe.get_roles(user)

#     if user == "Administrator" or "System Manager" in roles:
#         return ""

#     return f"""
#         `tabSales Order`.custom_product_offer IN (
#             SELECT name
#             FROM `tabProduct Offer Details`
#             WHERE owner = '{user}'
#         )
#     """

import frappe

# =====================================================
# LEAD
# =====================================================

def lead_permission_query(user=None):
    if not user:
        user = frappe.session.user

    roles = frappe.get_roles(user)

    # ==========================================
    # ADMIN
    # ==========================================
    if user == "Administrator" or "System Manager" in roles or "Marketing Manager" in roles:
        return ""

    conditions = []

    # # ==========================================
    # # MARKETING MANAGER OR ORIGINAL CREATOR
    # # ==========================================
    # # Fixed the 'or user' bug. Now it safely checks if they are the owner.
    # if "Marketing Manager" in roles or "Sales Master" in roles: 
    #     conditions.append(f"`tabLead`.owner = '{user}'")
    # else:
    #     # Fallback so any role can at least see records they personally created
    #     conditions.append(f"`tabLead`.owner = '{user}'")

    # ==========================================
    # REGIONAL MANAGER
    # ==========================================
    if "Regional Manager" in roles:
        conditions.append(f"`tabLead`.custom_regional_manager = '{user}'")

    # ==========================================
    # SALES TEAM (ENGINEER / PERSON / MANAGER)
    # ==========================================
    # They all see leads where they are assigned as the 'custom_sales_person'
    if "Sales Engineer" in roles or "Sales Person" in roles or "Sales Manager" in roles:
        conditions.append(f"`tabLead`.custom_sales_person = '{user}'")

    # ==========================================
    # NO ACCESS
    # ==========================================
    if not conditions:
        return "1=0"

    return "(" + " OR ".join(conditions) + ")"


# =====================================================
# CUSTOMER RFQ
# =====================================================

def customer_rfq_permission_query(user=None):
    if not user:
        user = frappe.session.user

    roles = frappe.get_roles(user)

    if user == "Administrator" or "System Manager" in roles or "Marketing Manager" in roles:
        return ""

    return f"""
        `tabCustomer RFQ`.lead IN (
            SELECT name FROM `tabLead` 
            WHERE owner = '{user}'
               OR lead_owner = '{user}'
               OR custom_regional_manager = '{user}'
               OR custom_sales_person = '{user}'
        )
    """


# =====================================================
# PRODUCT OFFER
# =====================================================

def product_offer_permission_query(user=None):
    if not user:
        user = frappe.session.user

    roles = frappe.get_roles(user)

    if user == "Administrator" or "System Manager" in roles or "Marketing Manager" in roles:
        return ""

    return f"`tabProduct Offer Details`.owner = '{user}'"


# =====================================================
# SALES ORDER
# =====================================================

def sales_order_permission_query(user=None):
    if not user:
        user = frappe.session.user

    roles = frappe.get_roles(user)

    if user == "Administrator" or "System Manager" in roles or "Marketing Manager" in roles:
        return ""

    return f"""
        `tabSales Order`.custom_product_offer IN (
            SELECT name FROM `tabProduct Offer Details` 
            WHERE owner = '{user}'
        )
    """
import frappe
from frappe.utils import nowdate

@frappe.whitelist()
def generate_offer_no():
    
    user = frappe.session.user

    # 1️⃣ Get User Full Name
    full_name = frappe.db.get_value("User", user, "full_name") or ""
    initials = "".join([w[0].upper() for w in full_name.split() if w])

    # 2️⃣ Get Active Fiscal Year
    fy = frappe.get_all(
        "Fiscal Year",
        filters={"disabled": 0},
        fields=["year_start_date", "year_end_date"],
        limit=1
    )

    if not fy:
        frappe.throw("No Active Fiscal Year found")

    start_year = str(fy[0].year_start_date.year)[-2:]
    end_year = str(fy[0].year_end_date.year)[-2:]

    fy_short = f"{start_year}-{end_year}"

    # 3️⃣ Get Last Offer Number
    last = frappe.get_all(
        "Product Offer Details",
        filters={
            "owner": user,
            "offer_no": ["not like", "%-R%"]
        },
        fields=["offer_no"],
        order_by="creation desc",
        limit=1
    )

    next_number = "0001"

    if last:
        last_no = last[0].offer_no
        last_digits = last_no.split("-")[-1]
        next_number = str(int(last_digits) + 1).zfill(4)

    offer_no = f"{initials}-{fy_short}-{next_number}"

    return offer_no
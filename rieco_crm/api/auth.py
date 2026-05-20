import frappe

def verify_homepage_access(context):
    """
    Intercepts website generation. Redirects specific roles ONLY if they 
    are accessing the root landing pages.
    """
    # 1. Safety check: Skip if user is not logged in
    user = frappe.session.user
    if user == "Guest":
        return

    # 2. Strict path check: Only redirect if they are trying to view the website homepage
    # This prevents the function from looping infinitely when loading /app pages
    current_request_path = frappe.local.request.path
    if current_request_path not in ["/", "/index", ""]:
        return

    # 3. Define the roles to check
    target_roles = {
        "Sales Manager", 
        "Marketing Manager", 
        "Regional Manager", 
        "Sales Engineer", 
        "Website Manager"
    }

    user_roles = set(frappe.get_roles(user))

    # 4. If they have the role, redirect them safely out of the website loop
    if target_roles.intersection(user_roles):
        frappe.redirect("/app/rieco-dashboard")
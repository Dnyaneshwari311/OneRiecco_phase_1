app_name = "rieco_crm"
app_title = "rieco_crm"
app_publisher = "dnyaneshwari"
app_description = "rieco crm"
app_email = "dnyaneshari.sherkar@excellminds.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "rieco_crm",
# 		"logo": "/assets/rieco_crm/logo.png",
# 		"title": "rieco_crm",
# 		"route": "/rieco_crm",
# 		"has_permission": "rieco_crm.api.permission.has_app_permission"
# 	}
# ]

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/rieco_crm/css/rieco_crm.css"
# app_include_js = "/assets/rieco_crm/js/rieco_crm.js"

# include js, css files in header of web template
# web_include_css = "/assets/rieco_crm/css/rieco_crm.css"
# web_include_js = "/assets/rieco_crm/js/rieco_crm.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "rieco_crm/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "rieco_crm/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "rieco_crm.utils.jinja_methods",
# 	"filters": "rieco_crm.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "rieco_crm.install.before_install"
# after_install = "rieco_crm.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "rieco_crm.uninstall.before_uninstall"
# after_uninstall = "rieco_crm.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "rieco_crm.utils.before_app_install"
# after_app_install = "rieco_crm.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "rieco_crm.utils.before_app_uninstall"
# after_app_uninstall = "rieco_crm.utils.after_app_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "rieco_crm.notifications.get_notification_config"

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# DocType Class
# ---------------
# Override standard doctype classes

# override_doctype_class = {
# 	"ToDo": "custom_app.overrides.CustomToDo"
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"rieco_crm.tasks.all"
# 	],
# 	"daily": [
# 		"rieco_crm.tasks.daily"
# 	],
# 	"hourly": [
# 		"rieco_crm.tasks.hourly"
# 	],
# 	"weekly": [
# 		"rieco_crm.tasks.weekly"
# 	],
# 	"monthly": [
# 		"rieco_crm.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "rieco_crm.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "rieco_crm.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "rieco_crm.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["rieco_crm.utils.before_request"]
# after_request = ["rieco_crm.utils.after_request"]

# Job Events
# ----------
# before_job = ["rieco_crm.utils.before_job"]
# after_job = ["rieco_crm.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"rieco_crm.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []

permission_query_conditions = {
    "Lead": "rieco_crm.api.sales_eng.lead_permission_query",
    "Sales Order": "rieco_crm.api.sales_eng.sales_order_permission_query",
    "Customer RFQ": "rieco_crm.api.sales_eng.customer_rfq_permission_query",
    "Product Offer Details": "rieco_crm.api.sales_eng.product_offer_permission_query"
}



# inside your custom app's hooks.py
# inside your_custom_app/hooks.py

update_website_context = "rieco_crm.api.auth.verify_homepage_access"

# app_include_js = [
#     "public/js/rieco_dashboard/styles.js",
#     "public/js/rieco_dashboard/utils.js",
#     "public/js/rieco_dashboard/dashboard.js",
#     "public/js/rieco_dashboard/lead_management.js",
#     "public/js/rieco_dashboard/rfq.js",
#     "public/js/rieco_dashboard/offers.js",
#     "public/js/rieco_dashboard/orders.js",
#     "public/js/rieco_dashboard/funnel.js",
#     "public/js/rieco_dashboard/workflow.js",
#     "public/js/rieco_dashboard/new_enquiry.js",
#     "public/js/rieco_dashboard/index.js"
# ]


app_include_js = [
    "/assets/rieco_crm/js/onerieco_workbench/styles.js",

    # # CORE
    # "/assets/rieco_crm/js/onerieco_workbench/core/layout.js",
    # "/assets/rieco_crm/js/onerieco_workbench/core/utils.js",
    # "/assets/rieco_crm/js/onerieco_workbench/core/router.js",

    # DASHBOARD
    "/assets/rieco_crm/js/onerieco_workbench/modules/dashboard/dashboard.js",

    # LEAD
    "/assets/rieco_crm/js/onerieco_workbench/modules/lead/lead_management.js",
    "/assets/rieco_crm/js/onerieco_workbench/modules/lead/new_enquiry.js",
    "/assets/rieco_crm/js/onerieco_workbench/modules/lead/new_lead.js",

    # RFQ
    "/assets/rieco_crm/js/onerieco_workbench/modules/rfq/rfq_register.js",
    "/assets/rieco_crm/js/onerieco_workbench/modules/rfq/new_rfq.js",
    # "/assets/rieco_crm/js/onerieco_workbench/modules/rfq/rfq_detail.js",

    # OFFER
    "/assets/rieco_crm/js/onerieco_workbench/modules/offer/offer_management.js",
    "/assets/rieco_crm/js/onerieco_workbench/modules/offer/create_offer.js",
    "/assets/rieco_crm/js/onerieco_workbench/modules/offer/offer_workflow.js",

    # ORDER
    "/assets/rieco_crm/js/onerieco_workbench/modules/order/order_register.js",
    "/assets/rieco_crm/js/onerieco_workbench/modules/order/new_order.js",

    # ANALYTICS
    "/assets/rieco_crm/js/onerieco_workbench/modules/analytics/funnel.js",
    
    "assets/rieco_crm/js/onerieco_workbench/modules/user/create_user.js",
    "assets/rieco_crm/js/onerieco_workbench/modules/user/user_list.js",
   
    # MAIN
    # "/assets/rieco_crm/js/onerieco_workbench/app.js"
]



fixtures = [
    {
        "dt": "Custom Field",
        "filters": [
            ["dt", "in", ["Lead", "Sales Order"]]
        ]
    },
    # 2️⃣ Client Scripts
    {
        "dt": "Client Script",
        "filters": [
            ["name", "in", [
                "Filter Regiona Manager On The Basis Of Territory",
                "Auto Select Lead Based On Role"
                
                
            ]]
        ]
    },
]


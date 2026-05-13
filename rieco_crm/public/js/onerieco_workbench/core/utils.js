// ============================================================
// utils.js  — Shared Helpers for OneRIECO Workbench
// ============================================================


// ===============================
// ROUTE / VIEW LOADER
// ===============================
window.load_view = function (view) {

    console.log("🔀 Switching to:", view);

    const routes = {
        dashboard: "load_dashboard_page",
        leads: "load_leads_page",
        "new-lead": "load_new_enquiry_page",

        rfq: "load_rfq_register_page",
        "new-rfq": "load_new_rfq_page",

        offers: "load_offer_register_page",
        "create-offer": "load_offer_form",

        orders: "load_order_register_page",
        "orders-form": "load_new_order_booking",

        funnel: "load_funnel_page"
    };

    let fn = routes[view];

    if (fn && typeof window[fn] === "function") {
        window[fn]();
    } else {
        console.error("❌ View not found:", view);
    }
};



// ===============================
// ACTIVE MENU HANDLER
// ===============================
window.set_active_menu = function ($el) {
    $(".nav-item").removeClass("active");
    $el.addClass("active");
};



// ===============================
// SAFE FRAPPE CALL (PROMISE)
// ===============================
window.safe_frappe_call = function (args) {

    return new Promise((resolve) => {

        frappe.call({
            method: args.method,
            args: args.args || {},
            callback: (r) => resolve(r.message || []),
            error: (err) => {
                console.error("API Error:", args.method, err);
                resolve([]);
            }
        });

    });
};



// ===============================
// FORMAT CURRENCY (₹)
// ===============================
window.format_currency = function (num) {
    return (num || 0).toLocaleString("en-IN");
};



// ===============================
// FORMAT CR / LAC
// ===============================
window.format_cr = function (num) {

    if (!num) return "0";

    const cr = num / 10000000;
    if (cr >= 1) return cr.toFixed(2) + " Cr";

    const lac = num / 100000;
    return lac.toFixed(2) + " L";
};



// ===============================
// FORMAT DATE (DD-MMM-YYYY)
// ===============================
window.format_date = function (date) {

    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};



// ===============================
// DAYS BETWEEN
// ===============================
window.days_between = function (d1, d2) {

    if (!d1 || !d2) return 0;

    return Math.max(
        0,
        (new Date(d2) - new Date(d1)) / (1000 * 60 * 60 * 24)
    );
};



// ===============================
// CLEAN CUSTOMER NAME
// ===============================
window.clean_customer_name = function (name) {

    if (!name) return "";

    return name
        .replace(/^M\/s\.\s*/i, "")
        .replace(/^M\/s\s*/i, "")
        .trim();
};



// ===============================
// VALIDATION HELPERS
// ===============================
window.validators = {

    required(value, field) {
        if (!value) {
            throw new Error(field + " is mandatory");
        }
    },

    email(value) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(value)) {
            throw new Error("Invalid Email ID");
        }
    },

    mobile(value) {
        const regex = /^[0-9]{10}$/;
        if (!regex.test(value)) {
            throw new Error("Mobile must be 10 digits");
        }
    }
};



// ===============================
// SHOW SUCCESS ALERT
// ===============================
window.show_success = function (msg) {
    frappe.show_alert({
        message: msg,
        indicator: "green"
    });
};



// ===============================
// SHOW ERROR ALERT
// ===============================
window.show_error = function (msg) {
    frappe.msgprint({
        title: "Error",
        indicator: "red",
        message: msg
    });
};



// ===============================
// LOADER HTML
// ===============================
window.get_loader = function () {
    return `<div style="padding:20px">Loading...</div>`;
};



// ===============================
// EMPTY STATE
// ===============================
window.empty_state = function (text = "No data found") {
    return `<div style="padding:15px;color:#999">${text}</div>`;
};



// ===============================
// GENERATE BAR (Analytics)
// ===============================
window.bar = function (label, value, text, color) {

    value = isNaN(value) ? 0 : value;
    value = Math.min(Math.max(value, 0), 100);

    return `
    <div style="margin-bottom:14px;display:flex;align-items:center;gap:10px">

        <div style="width:140px;font-weight:600">
            ${label}
        </div>

        <div style="flex:1;background:#eee;height:28px;border-radius:8px;overflow:hidden">
            <div style="
                width:${value}%;
                background:${color};
                height:100%;
                display:flex;
                align-items:center;
                justify-content:flex-end;
                padding-right:8px;
                color:#fff;
                font-weight:600;
                border-radius:8px;">
                ${value.toFixed(0)}%
            </div>
        </div>

        <div style="width:60px;text-align:right">
            ${text}
        </div>

    </div>`;
};



// ===============================
// VERTICAL BAR
// ===============================
window.vbar = function (label, value, height, color) {

    let safeHeight = Math.max(height || 0, 40);

    return `
    <div style="min-width:80px;text-align:center">

        <div style="font-weight:700;margin-bottom:4px">
            ${value}
        </div>

        <div style="
            height:${safeHeight}px;
            width:80px;
            margin:0 auto;
            border-radius:8px;
            background:${color};
        "></div>

        <div style="font-size:12px;margin-top:6px">
            ${label}
        </div>

    </div>`;
};
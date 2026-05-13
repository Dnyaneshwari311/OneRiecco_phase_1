// frappe.pages["rieco-dashboard"].on_page_load = function (wrapper) {

//     console.log("RIECO DASHBOARD LOADED");

//     let page = frappe.ui.make_app_page({
//         parent: wrapper,
//         title: "RIECO Dashboard",
//         single_column: true
//     });

//     window.wrapper = wrapper;

//     // wait for DOM safety
//     setTimeout(() => {
//         init_layout(wrapper);
//         init_router();
//         load_dashboard_content();
//     }, 100);
// };
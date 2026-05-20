function init_router() {

    $(document).off("click", ".nav-item");

    $(document).on("click", ".nav-item", function () {

        let view = $(this).data("view");

        switch (view) {

            // DASHBOARD
            case "dashboard":
                load_dashboard_content();
                break;

            // LEAD
            case "lead-management":
                load_lead_management();
                break;

            case "new-enquiry":
                load_new_enquiry_page();
                break;

            case "new-lead":
                load_new_lead_page();
                break;

            // RFQ
            case "rfq-register":
                load_rfq_register();
                break;

            case "new-rfq":
                load_new_rfq();
                break;

            // OFFER
            case "offer-management":
                load_offer_management();
                break;

            case "create-offer":
                load_offer_form();
                break;

            // ORDER
            case "order-register":
                load_order_register_page();
                break;

            case "new-order":
                load_new_order_booking();
                break;

            // ANALYTICS
            case "funnel":
                load_funnel_page();
                break;

            // USER CREATION
            case "user-creation":
                load_user_creation_page();
                break;
                
        }
    });
}
// =====================
// CUSTOM CSS
// =====================
function add_custom_css() {

    if ($("#onerieco-style").length) return;

    let css = `
        .no-navbar .navbar, .no-navbar .page-head { display: none !important; }

        .onerieco-container {
            display: flex;
            height: 100vh;
            width: 100vw;
            position: fixed;
            top: 0;
            left: 0;
            background: #f8fafc;
        }

        .onerieco-sidebar {
            width: 260px;
            background: rgb(30, 41, 59);
            color: #fff;
        }

        .nav-item {
            padding: 12px 20px;
            cursor: pointer;
        }

        .nav-item:hover {
            background: #334155;
        }

        .nav-item.active {
            background: #334155;
            border-left: 4px solid #3b82f6;
        }

        .onerieco-main {
            flex: 1;
            overflow-y: auto;
        }

        .top-header {
            background: #fff;
            padding: 15px;
            border-bottom: 1px solid #ddd;
        }

        .content-area {
            padding: 20px;
        }
    `;

    $("<style id='onerieco-style'>").html(css).appendTo("head");
}
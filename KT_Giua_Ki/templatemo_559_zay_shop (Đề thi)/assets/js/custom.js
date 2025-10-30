$(document).ready(function() {
    $("#toggleCategoryBtn").click(function() {
        const list = $("#category-list");

        if (list.is(":visible")) {
            list.fadeOut(600);
        } else {
            list.fadeIn(600);
        }
    });
});

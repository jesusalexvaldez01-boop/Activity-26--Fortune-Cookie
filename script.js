$(document).ready(function() {
    $('img').hover(
        function() {
            front = $(this).attr('data-alt-src');
            $(this).attr('data-alt-src', $(this).attr('src'));
            $(this).attr('src', front);
        },
        function() {
           
            back = $(this).attr('data-alt-src');
            $(this).attr('data-alt-src', $(this).attr('src'));
            $(this).attr('src', back);
        }
    );
});

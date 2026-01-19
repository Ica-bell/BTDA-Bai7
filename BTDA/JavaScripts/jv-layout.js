$(document).ready(function() {
		$('.menutitle').click(function() {
            $(this).next('.menu').slideToggle();
        });

        $('#toggle-btn').click(function() {
            $('#aside').toggleClass('open');
            $('.content').toggleClass('out')
        });
        
		$('#toggle-btn-wibu').click(function()
		{$('#wibu-nav').toggleClass('active')});
}); 
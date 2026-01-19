$(document).ready(function() {
		$('#more').click(function(){
        $('#box-1').slideToggle(700)});
		
		$('.trang-chuyen button').click(function(){
        const tabId = $(this).data('tab'); 
        $('.trang').removeClass('magic').hide();
        $('#' + tabId).fadeIn(400).addClass('magic')});
}); 